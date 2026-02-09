import { Singleton } from "../../core/common/Singleton";
import { MathUtil } from "../../core/utils/MathUtil";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";
import { UserModel } from "../../model/UserModel";
import { ui } from "../../ui/layaMaxUI"
import { PropType } from "../game/PropType";
import { Log } from "../../core/log/Log";
import { AppConfig } from "../../AppConfig";
import { Message } from "../message/Message";
export class GameScript extends Singleton{
    private view:ui.dialog.GameUI;
    private score:number = 0;
    private startScore:number = 0;
    private endScore:number = 0;
    private progressScore:number;
    private propType:PropType = PropType.None;
    public reisterView(view:ui.dialog.GameUI):void{
        this.view = view;
        this.addEvent();
        this.playHammerTween();
        this.playStickTween();
    }
    private addEvent():void{
        GameDispatcher.getInstance().on(EventName.START_ADD_TIMER,this,this.eableAddScoreTimer);
    }
    
    public startGame(isContinue:boolean):void{
        if(!isContinue){
            UserModel.getInstance().currentLevelScore = 0;
        }
        this.score = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore;
        let level:number = UserModel.getInstance().level;
        this.startScore = UserModel.getInstance().getLevelGoalScore(level - 1);
        this.endScore = UserModel.getInstance().getLevelGoalScore(level);
        this.progressScore = this.endScore - this.startScore;
        this.updateScoreUI();
        this.propType = PropType.None;
        this.view.hammerBox.visible = false;
        this.view.stickBox1.visible = false;
        this.view.stickBox2.visible = false;
        //this.showEcpm();
        this.getEcpm();
        console.error("游戏初始化主界面");
    }
    /* 使用打乱道具打乱面板 */
    public shufflePanel():void{
        this.view.hammerBox.visible = false;
        this.view.stickBox1.visible = false;
        this.view.stickBox2.visible = false;
        this.propType = PropType.None;
        GameDispatcher.getInstance().event(EventName.SHUFFLE_STAR_PANEL);
    }
    /* 使用锤子道具 */
    public eliminateOneStar():void{
        if(this.propType != PropType.None){
            this.propType = PropType.None;
            this.view.hammerBox.visible = false;
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
        }else{
            this.propType = PropType.Hammer
            this.view.hammerBox.visible = true;
        }
    }
    /* 使用魔法棒道具 */
    public replaceOneStar():void{
        if(this.propType != PropType.None){
            this.propType = PropType.None;
            this.view.hammerBox.visible = false;
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
        }else{
            this.propType = PropType.Stick;
            this.view.stickBox1.visible = true;
        }
    }
    /* 开启加积分定时器 */
    private eableAddScoreTimer():void{
        Laya.timer.clear(this,this.addScore);
        Laya.timer.frameLoop(1,this,this.addScore);
        Laya.timer.frameLoop(1,this,this.updatePointsLable);/*定时更新积分信息*/
    }
    /* 线性加积分 */
    private addScore():void{
        let currentLevelScore:number = UserModel.getInstance().currentLevelScore;//当前关卡获得的积分
        this.score = Math.floor(MathUtil.lerp(this.score,UserModel.getInstance().score + currentLevelScore,0.2));
        if(UserModel.getInstance().score + currentLevelScore - this.score <= 10){
            this.score = UserModel.getInstance().score + currentLevelScore;
            Laya.timer.clear(this,this.addScore);
        }
        this.updateScoreUI();
    }
    /* 更新积分UI */
    public updateScoreUI():void{
        this.view.txtScore.text = this.score + "";
        let subScore = this.score - this.startScore;
        let ratio:number = subScore / this.progressScore;
        if(ratio > 1){
            ratio = 1;
        }
        this.view.imgProgress.width = 667 * ratio;
    }
    /* 播放锤子缓动 */
    private async playHammerTween():Promise<void>{
        this.view.icon1.visible = true;
        await TweenUtil.toAsync(this.view.hammer,{x:353},800,null);
        await TweenUtil.toAsync(this.view.hammer,{rotation:30},250,null);
        await TweenUtil.toAsync(this.view.hammer,{rotation:-20},250,null);
        this.view.icon1.visible = false;
        await TweenUtil.toAsync(this.view.hammer,{x:522},350,null);
        this.playHammerTween();
    }
    /* 播放魔杖缓动 */
    private async playStickTween():Promise<void>{
        this.view.icon2.skin = "res/ui/icon/star1.png";
        this.view.stick.x = 505;
        this.view.stick.visible = true;
        await TweenUtil.toAsync(this.view.stick,{x:218,y:171},800,null);
        this.view.stickRect.visible = true;
        await TweenUtil.toAsync(this.view.stick,{x:274,y:92},400,null);
        await TweenUtil.toAsync(this.view.stick,{x:218,y:171},400,null);
        this.view.icon2.skin = "res/ui/icon/star5.png";
        await TweenUtil.delay(this.view.stick,200);
        this.view.stick.visible = false;
        this.view.stickRect.visible = false;
        await TweenUtil.delay(this.view.stick,300);
        this.playStickTween();
    }
    /* 获取当前使用的道具类型 */
    public getPropType():PropType{
        return this.propType;
    }
    /* 设置当前使用的道具类型 */
    public setPropType(value:PropType):void{
        this.propType = value;
    }
    /*更新积分*/
    public updatePointsLable():void{
        let local_score = Laya.LocalStorage.getItem("score");
        if(local_score == null){
            local_score = "0元" 
        }else{
            local_score = local_score + "元";
        }
        console.log("updatePointsLable 函数定时更新:" +local_score );
        this.view.points_lable.text = local_score;
    } 
    /*异步请求获取积分*/
    public getEcpm():void{
        let appName = Laya.LocalStorage.getItem("appName")
        //appName = "com.example.tianjin.xinliansheng.chali.calculator20230701";
        let authorization = Laya.LocalStorage.getItem("authorization")
        //authorization = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlvbmlkIjoib1NjTkQ2ZjZ3SUgteVBkNVFtN1V6Vmk4SE94NCIsImlkIjoxNzAyMjIyMTE1OTk3NDIxNTY5LCJleHAiOjE2OTU3MTM0ODUsImlhdCI6MTY5NTQ1NDI4NX0.k6kaTGAIO8kbvWodFI2eHb5u3oj6xehlz9iykL6zwr0";
         /*确定是那个基础URL*/
         let baseURLNumber= AppConfig.baseURLBool;
         let baseUrl = "";
         if (baseURLNumber == 1) {
             baseUrl = AppConfig.baseUrlLocal;
         }else if(baseURLNumber == 2){
             baseUrl = AppConfig.baseUrlTest;
         }else if(baseURLNumber == 3){
             baseUrl = AppConfig.baseUrlOnline;
         }
        if(appName != null && authorization != null){
            let url2: string = baseUrl + "/game/showGameEcpm?authorization="+authorization+"&appName="+appName;
            let xhr: Laya.HttpRequest = new Laya.HttpRequest();
            xhr.http.timeout = 10000; //设置超时时间
            xhr.send(url2, null, "get");
            xhr.once(Laya.Event.COMPLETE, this, (json) => {
                console.log(json);
                let data = JSON.parse(json);
                if (data.code == 1) {
                    console.log("返回值data:"+ data.code);
                    console.log("返回值data:"+ data.data.score);
                    console.log("返回值data:"+ data.msg);
                    Laya.LocalStorage.setItem("score",data.data.score + "");
                    console.log("score:"+Laya.LocalStorage.getItem("score")); 
                } else {
                    Laya.LocalStorage.setItem("score",0 + "");
                }
               
            });
        }
        
    }


    

}

