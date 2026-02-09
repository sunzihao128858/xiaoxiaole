import { ModelBase } from "../core/mvc/ModelBase";
import { GameDispatcher } from "../event/EventDispatcher";
import { EventName } from "../event/EventName";
import { UserSerializable } from "./UserSerializable";


export class UserModel extends ModelBase{
    //用户数据
    private _openid:number;
    private _nickname:string = "游客";
    private _avator:string = "res/ui/common/comm_avatar.jpg";
    //游戏数据
    private data:UserSerializable;
    constructor(){
        super();
        this.data = new UserSerializable();
        this.data.load();
    }
    initOpenID(openid){
        this._openid = openid;
    }
    updateNameAndAcatarurl(name, avatarUrl){
        this._nickname = name;
        this._avator = avatarUrl;

    }

    public get openid():number{
        return this._openid;
    }

    public get nickname():string{
        return this._nickname;
    }

    public get avator():string{
        return this._avator;
    } 
    /* 获取关卡 */
    public get level():number{
        return this.data.level;
    }
    public set level(value:number){
        this.data.level = value;
        this.data.save();
        GameDispatcher.getInstance().event(EventName.UPDATE_LEVEL);
    }
    /* 获取钻石 */
    public get diamond():number{
        return this.data.diamond;
    }
    public set diamond(value:number){
        this.data.diamond = value;
        this.data.save();
        GameDispatcher.getInstance().event(EventName.UPDATE_DIAMOND);
    }

    /* 获取总分数 */
    public get score():number{
        return this.data.score;
    }
    public set score(value:number){
        this.data.score = value;
        this.data.save();
    }
    /* 获取当前关卡获得的分数 */
    public get currentLevelScore():number{
        return this.data.currentLevelScore;
    }
    public set currentLevelScore(value:number){
        this.data.currentLevelScore = value;
        this.data.save();
    }
    private scoreObj:Object = {1:10,2:20,3:45,4:80,5:125,6:180,7:245,8:320,9:405,
                                10:500,11:605,12:720,13:845
                            }
    public addScore(value:number):void{
        if(value <= 13){
            this.data.currentLevelScore += this.scoreObj[value];
        }else{
            this.data.currentLevelScore += 800 + (value - 13) * 100;
        } 
        this.data.save();
    }
    /* 获取关卡目标分数 */
    public getLevelGoalScore(level:number):number{
        if(level == 0){
            return 0;
        }else if(level == 1){
            // return 200; // 不行不能跳关
            return 1000;
        }else{
            return (level - 1)* 2500;
        }
    }

    /* 获取dataArr */
    public get dataArr():number[][]{
        return this.data.dataArr;
    }
    public set dataArr(value:number[][]){
        this.data.dataArr = value;
        this.data.save();
    }

    /* 获取uid */
    public get uid():string{
        return this.data.uid;
    }
    public set uid(value:string){
        this.data.uid = value;
        console.log("缓存uid:",value,this.data)
        this.data.save();
    }
    public clear():void{
        localStorage.clear();
    }

 
}