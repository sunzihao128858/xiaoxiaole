import { RequestController } from "../../controller/RequestController";
import { AudioManager } from "../../core/mvc/AudioManager";
import { UIMgr } from "../../core/ui/UIMgr";
import { MathUtil } from "../../core/utils/MathUtil";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";
import { EliminateAlgorithm } from "../../logic/EliminateAlgorithm";
import { UserModel } from "../../model/UserModel";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";
import { ui } from "../../ui/layaMaxUI";
import { FxStar } from "../common/FxStar";
import { UIMainCtl } from "../main/UIMainCtl";
import { Message } from "../message/Message";
import { GameScript } from "../scripts/GameScript";
import { UIDefine } from "../UIDefine";
import { ImgTween } from "./ImgTween";
import { PropType } from "./PropType";
import { Star } from "./Star";
import { StarItem } from "./StarItem";


export class StarPanel extends Laya.Sprite{
    private ITEM_WIDTH:number = 72;//item宽
    private ITEM_HEIGHT:number = 72;//item高
    private PACE_X:number = 0;//左右间距
    private PACE_Y:number = 0;//上下间距
    private view:ui.dialog.GameUI;
    private itemArr:StarItem[][];//item数组
    private dataArr:number[][];//数据数组
    private pMouse:Laya.Point = new Laya.Point();//鼠标坐标位置
    private pTemp:Laya.Point = new Laya.Point();//临时坐标位置
    private isAnimation:boolean = false;
    private pointList:Laya.Point[] = [];//提示用户能消除的点
    constructor(view:ui.dialog.GameUI){
        super();
        this.view = view;
        this.width = (this.ITEM_WIDTH + 2 * this.PACE_X) * 10;
        this.height = (this.ITEM_HEIGHT + 2 * this.PACE_Y) * 10;
        this.addEvent();
    }
    /* 获取item坐标x */
    private getItemPositionX(index:number):number{
        return index * (this.ITEM_WIDTH + 2 * this.PACE_X) + this.PACE_X;
    }
    /* 获取item坐标Y */
    private getItemPositionY(index:number):number{
        return index * (this.ITEM_HEIGHT + 2 * this.PACE_Y) + this.PACE_Y;
    }
    /* 监听事件 */
    private addEvent():void{
        this.on(Laya.Event.MOUSE_DOWN,this,this.onMouseDown);
        GameDispatcher.getInstance().on(EventName.SHUFFLE_STAR_PANEL,this,this.shufflePanel);
    }
    /* isContinue 是否继续游戏 */
    public startGame(isContinue:boolean = false):void{
        this.view.maskArea.visible = false;
        if(!isContinue || UserModel.getInstance().dataArr == null){//重新开始游戏
            EliminateAlgorithm.getInstance().generateDataArr();
            this.dataArr = EliminateAlgorithm.getInstance().getDataArr();
            UserModel.getInstance().dataArr = this.dataArr.concat([]);
            
        }else{//继续游戏
            this.dataArr = UserModel.getInstance().dataArr.concat([]);
            EliminateAlgorithm.getInstance().setDataArr(this.dataArr); 
        }
        this.clearPanel();
        this.initPanel();
        Laya.timer.once(800,this,function():void{
            this.playStartTween();
            Laya.timer.once(2000,this,this.scaleAnimationTimer);
        })
    }
    /* 播放一开始的缓动 */
    private playStartTween():void{
        this.isAnimation = true;
        let maxTime:number = 0;
        for(let i:number = 0; i <= 9; i++){
            let item:StarItem;
            for(let j:number = 0; j <= 9; j++){
                item = this.itemArr[i][j];
                if(item){
                    let x:number = this.getItemPositionX(j);
                    let y:number = this.getItemPositionY(i);
                    if((500 - i * i * 5 + 300 - j * j * 2 + (9 - i) * 40 + (9 - j) * 10) > maxTime){
                        maxTime = 500 - i * i * 5 + 300 - j * j * 2, (9 - i) * 40 + (9 - j) * 10;
                    }
                    item.movePostion(x,y,500 - i * i * 5 + 300 - j * j * 2, (9 - i) * 10 + (9 - j) * 10);
                }
            }
        }
        Laya.timer.once(maxTime,this,function():void{
            this.isAnimation = false;
        })
    }
    
    private clickCount:number = 0;

    /* 鼠标按下 */
    private onMouseDown():void{
        if(this.isAnimation){
            return;
        }
        
      

        this.pMouse.setTo(Laya.MouseManager.instance.mouseX,Laya.MouseManager.instance.mouseY);
        this.pTemp = this.globalToLocal(this.pMouse);
        let i:number = Math.floor(this.pTemp.y / (this.ITEM_HEIGHT + 2 * this.PACE_Y));
        let j:number = Math.floor(this.pTemp.x / (this.ITEM_WIDTH + 2 * this.PACE_X));
        let id:number = this.dataArr[i][j];
        if(id <= 0){
            return;
        }

        this.clickCount++;
        console.log("点击次数:"+this.clickCount);
        if(this.clickCount == 3){

            // 模拟【增加钻石】弹框-点击看广告
            //Message.show("看广告赚钻石");
            UIMgr.show(UIDefine.UIAddDiamondCtl);

            this.clickCount = 0;
        }


        let item:StarItem = this.itemArr[i][j];
        item && item.scaleAnimation();
        let propType:number = GameScript.getInstance().getPropType();//道具类型
        if(propType == PropType.None){//没有使用道具
            let isSuccess:Boolean = EliminateAlgorithm.getInstance().clickEliminate(i,j);
            if(isSuccess){//消除成功
                let closeList:Laya.Point[] = EliminateAlgorithm.getInstance().getCloseList();
                UserModel.getInstance().addScore(closeList.length);//加分数
                console.log("消除位置:",closeList);
                this.createMoveStar(closeList.concat([]),id);//移动星星到进度条
                this.clearPointList();
                this.updatePanel();//更新面板
            }
        }else if(propType == PropType.Hammer){//使用锤子道具
            this.eliminateOneStar(i,j,id);
            this.view.hammerBox.visible = false;
            GameScript.getInstance().setPropType(PropType.None);
            UserModel.getInstance().diamond -= 50;
            this.moveTweenBottom();
        }else{//使用魔杖道具
            this.view.stickBox2.visible = true;
            let x:number = this.getItemPositionX(j);
            let y:number = this.getItemPositionY(i);
            let point:Laya.Point = this.localToGlobal(new Laya.Point(x + this.ITEM_WIDTH / 2, y + this.ITEM_HEIGHT / 2));
            this.view.stickBox2.y = point.y - 200;
            this.view.stickBox2.x = MathUtil.clamp(point.x,227,520);
            let arr:number[] = [1,2,3,4,5];
            arr.splice(arr.indexOf(id),1);
            for(let k:number = 1; k <= 4; k++){
                this.view["star" + k].off(this,this.replaceOneStar);
                this.view["star" + k].skin = "res/ui/icon/star" + arr[k - 1] + ".png";
                this.view["star" + k].on(Laya.Event.CLICK,this,this.replaceOneStar,[i,j,arr[k - 1]]);
            }
        }
    }

    private moveTweenBottom():void{
        let maxTime:number = 1;
        for(let i:number = 9; i >= 0; i--){
            for(let j:number = 0; j <= 9; j++){
                let tempI:number = i;
                let id:number = this.dataArr[tempI][j];
                if(id <= 0){
                    continue;
                } 
                while(tempI < 9){//向下检测
                    tempI++;
                    if(this.dataArr[tempI][j] > 0){
                        tempI--;
                        break;
                    }
                }
                if(tempI != i){
                    let item:StarItem = this.itemArr[i][j];
                    this.dataArr[i][j] = 0;
                    this.dataArr[tempI][j] = id;
                    this.itemArr[i][j] = null;
                    this.itemArr[tempI][j] = item;
                    item.movePostion(this.getItemPositionX(j),this.getItemPositionY(tempI),(tempI - i) * 50);
                    if((tempI - i) * 50 > maxTime){
                        maxTime = (tempI - i) * 50;
                    } 
                }
            }
        }
        Laya.timer.once(maxTime + 200,this,this.moveTweenLeft);
    }
    private moveTweenLeft():void{
        let sStarJ:number = -1;
        let eStarJ:number = -1;
        let sEmptyJ:number = -1;
        for(let j:number = 0; j <= 9; j++){//找第一个空位置
            if(this.dataArr[9][j] <= 0){
                sEmptyJ = j;
                break;
            }
        }
        if(sEmptyJ < 0){//一个空位置都没有,直接结束,不用缓动
            this.isAnimation = false;
            let restEableEliminatePointList:Laya.Point[][] = EliminateAlgorithm.getInstance().restElimiatePointList();
            if(restEableEliminatePointList.length > 0){
                let arrPoint:Laya.Point[] = restEableEliminatePointList[Math.floor(Math.random() * restEableEliminatePointList.length)];//随机一组能消除的点数组出来
               
                for(let i:number = 0; i < arrPoint.length; i++){
                    let point:Laya.Point = new Laya.Point();
                    point.setTo(arrPoint[i].x,arrPoint[i].y);
                    this.pointList.push(point);
                }
                console.log("提示的可消除的星星:",this.pointList);
                
            }else{
                this.playPanelAlphaTween();
            }
            UserModel.getInstance().dataArr = this.dataArr;
            return;
        }
        for(let j:number = 0; j <= 9; j++){//找要缓动的第一个星星位置
            if(this.dataArr[9][j] > 0 && j > sEmptyJ){
                sStarJ = j;
                break
            }
        }
        if(sStarJ < sEmptyJ){//空位置全部在右边,,直接结束,不用缓动
            this.isAnimation = false;
            let restEableEliminatePointList:Laya.Point[][] = EliminateAlgorithm.getInstance().restElimiatePointList();
            if(restEableEliminatePointList.length > 0){//还能消除
                let arrPoint:Laya.Point[] = restEableEliminatePointList[Math.floor(Math.random() * restEableEliminatePointList.length)];//随机一组能消除的点数组出来
                for(let i:number = 0; i < arrPoint.length; i++){
                    let point:Laya.Point = new Laya.Point();
                    point.setTo(arrPoint[i].x,arrPoint[i].y);
                    this.pointList.push(point);
                }
            }else{//不能消除了
                this.playPanelAlphaTween();
            }
            UserModel.getInstance().dataArr = this.dataArr;
            return;
        }
        for(let j:number = sStarJ + 1; j <= 9; j++){//找要缓动的最后一个星星位置
            if(this.dataArr[9][j] <= 0){
                eStarJ = j - 1;
                break;
            }else{
                eStarJ = 9;
            }
        }
        if(eStarJ < 0){
            eStarJ = sStarJ;
        }
        let num:number = sStarJ - sEmptyJ;
        for(let i:number = 0; i <= 9; i++){
            for(let j:number = sStarJ; j <= eStarJ; j++){
                this.dataArr[i][j - num] =  this.dataArr[i][j];
                this.dataArr[i][j] = 0;
                let item:StarItem = this.itemArr[i][j];
                this.itemArr[i][j] = null;
                this.itemArr[i][j - num] = item;
                item && item.movePostion(this.getItemPositionX(j - num),this.getItemPositionY(i), num * 50,0);
            }
        }
        Laya.timer.once(num * 50,this,function():void{
            this.moveTweenLeft();
        })
    }
    /* 清空面板,移除所有星星(不影响数据) */
    private clearPanel():void{
        if(this.itemArr){
            for(let i:number = 0; i <= 9; i++){
                for(let j:number = 0; j <= 9; j++){
                    if(this.dataArr[i][j] > 0){
                        let item:StarItem = this.itemArr[i][j];
                        item && item.recover();
                    }
                }
            }
        }
        this.itemArr = [];
    }
    /* 初始化面板 */
    private initPanel():void{
        for(let i:number = 0; i <= 9; i++){
            let arr:StarItem[] = [];
            let item:StarItem;
            for(let j:number = 0; j <= 9; j++){
                let id:number = this.dataArr[i][j];
                if(id > 0){
                    item = StarItem.createStarItem();
                    item.setId(id);
                    this.addChild(item);
                    let x:number = this.getItemPositionX(j);
                    let y:number = this.getItemPositionY(i);
                    item.pos(x,y - item.height - this.height - (this.parent as Laya.Image).y);
                    arr.push(item);
                }else{
                    arr.push(null);
                }
            }
            this.itemArr.push(arr);
        }
    }
    /* 消掉星星,更新面板(不影响数据) */
    private updatePanel():void{
        for(let i:number = 0; i <= 9; i++){
            let item:StarItem;
            for(let j:number = 0; j <= 9; j++){
                if(this.dataArr[i][j] <= 0){
                    item = this.itemArr[i][j];
                    item && item.recover();
                    this.itemArr[i][j] = null;
                }
            }
        }
        this.isAnimation = true;
        Laya.timer.once(100,this,this.moveTweenBottom)
    }
    /* 打乱面板,刷新星星位置(影响数据) */
    public shufflePanel():void{
        UserModel.getInstance().diamond -= 50;
        EliminateAlgorithm.getInstance().shuffle();
        this.clearPanel();
        for(let i:number = 0; i <= 9; i++){
            let arr:StarItem[] = [];
            let item:StarItem;
            for(let j:number = 0; j <= 9; j++){
                let id:number = this.dataArr[i][j];
                if(id > 0){
                    item = StarItem.createStarItem();
                    item.setId(id);
                    this.addChild(item);
                    let x:number = this.getItemPositionX(j);
                    let y:number = this.getItemPositionY(i);
                    item.pos(x,y);
                    arr.push(item);
                }else{
                    arr.push(null);
                }
            }
            this.itemArr.push(arr);
        }
        this.clearPointList();
    }
    /* 消灭一个星星 */
    public eliminateOneStar(i:number,j:number,id:number = 1):void{
        let isSuccess:boolean = EliminateAlgorithm.getInstance().eliminateOneStar(i,j);
        if(isSuccess){
            this.createMoveStar([new Laya.Point(i,j)],id);
            let item:StarItem = this.itemArr[i][j];
            item.recover();
        }
        this.isAnimation = true;
        Laya.timer.once(100,this,this.moveTweenBottom);
    }
    /* 替换一个星星 */
    public replaceOneStar(i:number,j:number,value:number):void{
        let isSuccess:boolean = EliminateAlgorithm.getInstance().replaceOneStar(i,j,value);
        if(isSuccess){
            this.itemArr[i][j].setId(value);
        }
        GameScript.getInstance().setPropType(PropType.None);
        this.view.stickBox1.visible = false;
        this.view.stickBox2.visible = false;
        UserModel.getInstance().diamond -= 50;
        this.clearPointList();
    }
    /* 创建星星,移动到进度条
    *  发射粒子星星
    */
    private createMoveStar(pointArr:Laya.Point[],id:number = 1):void{
        for(let i:number = 0; i < pointArr.length; i++){
            let point:Laya.Point = new Laya.Point(pointArr[i].x,pointArr[i].y)
            point.setTo(this.getItemPositionX(point.y),this.getItemPositionY(point.x));
            point = this.localToGlobal(point,true);
            point.setTo(point.x + this.ITEM_WIDTH / 2, point.y + this.ITEM_HEIGHT / 2);
            //发射粒子
            let fxStar:FxStar = new FxStar(id);
            this.view.addChild(fxStar);
            fxStar.shoot();
            fxStar.pos(point.x,point.y);
            Laya.timer.once(2000,this,function():void{
                fxStar.destroy();
            })
            //移动星星
            let star:Star = Star.CreateStar();
            this.view.addChild(star);
            star.posMoveToPos(point.x,point.y,416,150,200);
        }
        let count:number = Math.ceil(pointArr.length / 2);
        for(let i:number = 0; i <= count; i++){
            Laya.timer.once(100 * i,this,function():void{
                AudioManager.getInstance().playSound("eliminate");
            })
        }
        if(pointArr.length >= 4){
            Laya.timer.once(200,this,function():void{
                let img:Laya.Image = ImgTween.createImg(pointArr.length);
                this.view.addChild(img);
                img.pos(this.view.width / 2,this.view.height / 2);
                ImgTween.playTween(img);
            })
        }  
    }
    
    /* 来回放大缩小星星,提醒用户该星星可以消除 */
    private scaleAnimationTimer():void{
        if(this.pointList.length > 0){
            for(let i:number = 0; i < this.pointList.length; i++){
                let x:number = this.pointList[i].x;
                let y:number = this.pointList[i].y;
                let item:StarItem = this.itemArr[x][y];
                if(item){
                    item.continueScaleAnimation();
                }
            }
        }
    }
    /* 清除可以消除的点数组 */
    private clearPointList():void{
        Laya.timer.clear(this,this.scaleAnimationTimer);
        for(let i:number = 0; i < this.pointList.length; i++){
            let x:number = this.pointList[i].x;
            let y:number = this.pointList[i].y;
            let item:StarItem = this.itemArr[x][y];
            if(item){
                item.clearScaleAnimation();
                item.icon.scale(1,1);
            }
            this.pointList[i].recover();
        }
        this.pointList = [];
        Laya.timer.once(2000,this,this.scaleAnimationTimer);
    }
    /* 播放面板透明度变化 */
    private async playPanelAlphaTween():Promise<void>{
        this.view.maskArea.visible = true;
        //是否通关
        let isPass:boolean = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore >= UserModel.getInstance().getLevelGoalScore(UserModel.getInstance().level)
        await TweenUtil.toAsync(this,{alpha:0.3},400);
        await TweenUtil.toAsync(this,{alpha:1},400);
        await TweenUtil.toAsync(this,{alpha:0.3},400);
        await TweenUtil.toAsync(this,{alpha:1},400);
        await TweenUtil.toAsync(this,{alpha:0.3},400);
        await TweenUtil.toAsync(this,{alpha:1},400);
        UserModel.getInstance().dataArr = null;
        UserModel.getInstance().diamond += 1;
        let index:number = 0;
        if(isPass){
            for(let i:number = 0; i <= 9; i++){
                for(let j:number = 0; j <= 9; j++){
                    let id:number = this.dataArr[i][j];
                    if(id > 0){
                        index++;
                        let time:number = index * 80 - index * index * 8;
                        if(time < 0){
                            time = 0;
                        }
                        Laya.timer.once(time,this,function():void{
                            let point:Laya.Point = new Laya.Point(j,i)
                            point.setTo(this.getItemPositionX(point.x),this.getItemPositionY(point.y));
                            point = this.localToGlobal(point,true);
                            point.setTo(point.x + this.ITEM_WIDTH / 2, point.y + this.ITEM_HEIGHT / 2);
                            //发射粒子
                            let fxStar:FxStar = new FxStar(id);
                            this.view.addChild(fxStar);
                            fxStar.shoot();
                            fxStar.pos(point.x,point.y);
                            let item:StarItem = this.itemArr[i][j];
                            this.itemArr[i][j] = null;
                            item.recover();
                            Laya.timer.once(2000,this,function():void{
                                fxStar.destroy();
                            })
                        })
                    }
                }
            }
            UserModel.getInstance().score += UserModel.getInstance().currentLevelScore;
            // RequestController.getInstance().requestUploadScore(UserModel.getInstance().score,UserModel.getInstance().level);
            UserModel.getInstance().level += 1;
            Laya.timer.once(1000,this,function():void{
                UIMgr.show(UIDefine.UIGameVictoryCtl);//打开胜利页面
            })
        }else{
            // UserModel.getInstance().level = 1;
            Laya.timer.once(1000,this,function():void{
                UIMgr.show(UIDefine.UIGameFailCtl);//打开失败页面
              
            })
        }
    }







}