/* 
* 初品消消乐消除算法逻辑
*/
import { Singleton } from "../core/common/Singleton";
import RandomUtil from "../core/utils/RandomUtil";
import { UserModel } from "../model/UserModel";
export class EliminateAlgorithm extends Singleton{
    private dataArr:number[][];
    private currentId:number = 1;
    private openList:Laya.Point[] = [];//待检测列表
    private closeList:Laya.Point[] = [];//不需要检测列表
    private eableEliminatePointList:Laya.Point[][] = [];//星星面板上所有可以消除的星星数组
    private createPoint(x:number,y:number):Laya.Point{
        let point:Laya.Point;
        point = new Laya.Point();
        point.setTo(x,y);
        return point;
    }
    /* 清空开发列表 */
    private clearOpenList():void{
        for(let i:number = 0; i < this.openList.length; i++){
            this.openList[i].recover();
        }
        this.openList = [];
    }
    /* 清空关闭列表 */
    private clearCloseList():void{
        for(let i:number = 0; i < this.closeList.length; i++){
            this.closeList[i].recover();
        }
        this.closeList = [];
    }
    /* 获取数据数组 */
    public getDataArr():number[][]{
        return this.dataArr;
    }
    /* 设置数据数组 */
    public setDataArr(arr:number[][]):void{
        this.dataArr = arr;
    }
    /* 获取关闭列表 */
    public getCloseList():Laya.Point[]{
        return this.closeList;
    }
    /* 生成数据数组 */
    public generateDataArr():void{
        this.dataArr = [];
        for(let i:number = 0; i <= 9; i++){
            let arr:number[] = [];
            for(let j:number = 0; j <= 9; j++){
                arr.push(RandomUtil.randomInt(1,6));
            }
            this.dataArr.push(arr);
        }
    }
    /**点击消除 
    * @param x代表点击的星星处于的行数 0~9
    * @param y代表点击的星星处于的列数 0~9
    * @return 返回点击是否能够消除星星
    */
    public clickEliminate(x:number,y:number):boolean{
        let isSuccess:boolean = this.isEableEliminate(x,y);
        if(isSuccess){
            for(let i:number = 0; i < this.closeList.length; i++){
                let x:number = this.closeList[i].x;
                let y:number = this.closeList[i].y;
                this.dataArr[x][y] = 0;
            }
            UserModel.getInstance().dataArr = this.dataArr;//本地重存一下星星数组数据
        }
        return isSuccess;
    }
    /**判断点击的星星能否消除 
    * @param x代表点击的星星处于的行数 0~9
    * @param y代表点击的星星处于的列数 0~9
    */
    private isEableEliminate(x:number,y:number):boolean{
        this.clearCloseList();
        this.clearOpenList();
        this.currentId = this.dataArr[x][y];
        if(this.currentId <= 0){
            return false;
        }
        this.openList.push(this.createPoint(x,y));
        let isEablePush:boolean = false;
        for(let i:number = 0; i < this.openList.length; i++){//检测开放列表
            //检测上
            x = this.openList[i].x;
            y = this.openList[i].y - 1; 
            isEablePush = this.isEablePushOpenList(x,y);
            if(isEablePush){
                this.openList.push(this.createPoint(x,y));
            }
            //检测下
            x = this.openList[i].x;
            y = this.openList[i].y + 1; 
            isEablePush = this.isEablePushOpenList(x,y);
            if(isEablePush){
                this.openList.push(this.createPoint(x,y));
            }
            //检测左
            x = this.openList[i].x - 1;
            y = this.openList[i].y; 
            isEablePush = this.isEablePushOpenList(x,y);
            if(isEablePush){
                this.openList.push(this.createPoint(x,y));
            }
            //检测右
            x = this.openList[i].x + 1;
            y = this.openList[i].y; 
            isEablePush = this.isEablePushOpenList(x,y);
            if(isEablePush){
                this.openList.push(this.createPoint(x,y));
            }
            this.closeList.push(this.openList.shift());
            i--;
        }
        if(this.closeList.length >= 2){
            return true;
        }else{
            return false;
        }
    }
    /** 能否放进开放列表 
    * @param x代表点击的星星处于的行数 0~9
    * @param y代表点击的星星处于的列数 0~9
    * @return 返回是否能放进开放列表
    */
    private isEablePushOpenList(x:number,y:number):boolean{
        if(0 <= x && x <= 9 ){
            if(0 <= y && y <= 9){
                if(this.dataArr[x][y] == this.currentId){//id相等
                    for(let j:number = 0; j < this.openList.length; j++){//开放列表没有
                        if(this.openList[j].x == x && this.openList[j].y == y){
                            return false;
                        }
                    }
                    for(let i:number = 0; i < this.closeList.length; i++){//关闭列表也没有
                        if(x == this.closeList[i].x && y == this.closeList[i].y){
                            return false;
                        }
                    }
                    return true;
                }
            }
        }
        return false;
    }
    /* 刷新,打乱星星数组 */
    public shuffle():void{
        let arr:number[] = [];
        for(let i:number = 0; i <= 9; i++){
            for(let j:number = 0; j <= 9; j++){
                let id:number = this.dataArr[i][j];
                if(id > 0){
                    this.dataArr[i][j] = 0;
                    arr.push(id);
                }
            }
        }
        arr = RandomUtil.randomShuffle(arr);
        for(let j:number = 0; j <= 9; j++){//最底部先填满数据
            if(arr.length > 0){
                this.dataArr[9][j] = arr.pop();
            }else{
                return;
            }
        }
        let randomArr:number[] = [0,1,2,3,4,5,6,7,8,9];
        while(arr.length > 0){
            let randomJ:number = randomArr[RandomUtil.randomInt(0,randomArr.length)];
            let i:number = 9;
            while(i >= 0 && this.dataArr[i][randomJ] > 0){
                i--;
            }
            this.dataArr[i][randomJ] = arr.pop();
            if(i == 0){
                for(let k:number = 0; k <= randomArr.length; k++){
                    if(randomArr[k] == randomJ){
                        randomArr.splice(k,1);
                    }
                }
            }
        }
        UserModel.getInstance().dataArr = this.dataArr;//重新本地存储星星数组
    }
    /** 消灭一个星星 
    * @param x代表要消灭的星星处于的行数 0~9
    * @param y代表要消灭的星星处于的列数 0~9
    */
    public eliminateOneStar(i:number,j:number):boolean{
        let id:number = this.dataArr[i][j];
        if(id <= 0){
            return false;
        }else{
            this.dataArr[i][j] = 0;
            UserModel.getInstance().dataArr = this.dataArr;//重新本地存储星星数组
            return true;
        }
    }
    /**替换一个星星
    * @param x代表要替换的星星处于的行数 0~9
    * @param y代表要替换的星星处于的列数 0~9 
    * @param value 替换成的星星
    * @param return 是否替换成功
    */
    public replaceOneStar(i:number,j:number,value:number):boolean{
        let id:number = this.dataArr[i][j];
        if(id <= 0){
            return false;
        }else{
            this.dataArr[i][j] = value;
            UserModel.getInstance().dataArr = this.dataArr;
            return true;
        }
    }
    /** 星星面板上所有可以消除的星星数组
    ** @return 返回剩余可消除的列表
    */
    public restElimiatePointList():Laya.Point[][]{
        //重置一下可消除列表
        for(let i:number = 0; i < this.eableEliminatePointList.length; i++){
            for(let j:number = 0; j < this.eableEliminatePointList[i].length; j++){
                this.eableEliminatePointList[i][j].recover();
            }
        }
        this.eableEliminatePointList = [];
        //遍历每一颗星星
        for(let i:number = 0; i <= 9; i++){
            for(let j:number = 0; j <= 9; j++){
                //检测该星星是否已经在可消除列表里
                let isExist:boolean = false;
                isExist = this.isExistEliminateList(i,j);
                if(isExist){
                    continue;
                }
                let pointList:Laya.Point[] = [];
                if(this.isEableEliminate(i,j)){//找出该星星周围跟它形成可消除的数组
                    for(let k:number = 0; k < this.closeList.length; k++){
                        let point:Laya.Point = new Laya.Point();
                        point.setTo(this.closeList[k].x,this.closeList[k].y);
                        pointList.push(point);
                    }
                    this.eableEliminatePointList.push(pointList);//添加进可消除的列表里
                }
            }
        }
        //console.log(this.eableEliminatePointList);
        if(this.eableEliminatePointList.length > 0){
            console.log("还能消除");
        }else{
            console.log("不能消除了");
        }
        return this.eableEliminatePointList;
    }
    /**检测该星星是否存在可消除的列表里了 
     * @param x代表星星处于的行数 0~9
     * @param y代表星星处于的列数 0~9
     * @return 该星星是否存在于可消除的列表里
    */
    private isExistEliminateList(x:number,y:number):boolean{
        for(let i:number = 0; i < this.eableEliminatePointList.length; i++){
            for(let j:number = 0; j < this.eableEliminatePointList[i].length; j++){
                let point:Laya.Point = this.eableEliminatePointList[i][j];
                if(point.x == x && point.y == y){
                    return true;
                }
            }
        }
        return false;
    }
    
}