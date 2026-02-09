import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { UIMgr } from "../../core/ui/UIMgr";
import { UIDefine } from "../UIDefine";
import { UserModel } from "../../model/UserModel";
import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";
import { Message } from "../message/Message";
import { Log } from "../../core/log/Log"
import { AppConfig } from "../../AppConfig";
export class UIGameVictoryCtl extends UIBaseCtl<ui.dialog.GameVictoryUI>{
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnClose,Laya.Event.CLICK,this.clickBtnClose,null],
            [this.view.btnNext,Laya.Event.CLICK,this.clickBtnNext,null],
            [this.view.btnParade,Laya.Event.CLICK,this.clickBtnParade,null],
            [this.view.btnScore,Laya.Event.CLICK,this.clickBtnScore,null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/game_result.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.GameVictoryUI;
    }
    protected onAdapter(w:number,h:number):void{  
    }
    protected onLoad():void{
        
    }
    protected onShow():void{
        this.view.txtLevel.text = "第" + (UserModel.getInstance().level - 1) + "关";
        this.view.txtScore.text = UserModel.getInstance().score + "";
        this.view.currScore.text = "本局增加积分："+UserModel.getInstance().currentLevelScore + "";
        this.view.imgHalo.rotation = 0;
        // console.log(UserModel.getInstance().score);
        // console.log(UserModel.getInstance().currentLevelScore);
        Laya.timer.frameLoop(1,this,this.rotateHaloIcon);
        PlatformAdapter.getInstance().showInterstitial();
        //成功保存信息
        this.saveGameMsg();
    }
    /* 点击下一关按钮 */
    private clickBtnNext():void{
        UserModel.getInstance().currentLevelScore = 0;
        GameDispatcher.getInstance().event(EventName.GAME_START,true);
        this.clearTimer();
        this.hide();
    }
    /* 点击炫耀按钮 */
    private clickBtnParade():void{
        PlatformAdapter.getInstance().shareAppMessage((res)=>function(){
            if(res){
                Message.show("分享成功");
            }
        });
    }
    /* 点击关闭按钮 */
    private clickBtnClose():void{
        GameDispatcher.getInstance().event(EventName.CLOSE_GAME_VIEW);
        this.hide();
        this.clearTimer();
    }
    /* 点击双倍积分按钮 */
    private clickBtnScore():void{
        if (Laya.Browser.onTTMiniGame) {
            PlatformAdapter.getInstance().showVideoAd((res) => {
                if (res) {
                    
                }
            });
            return;
        }
        UserModel.getInstance().score = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore;
        UserModel.getInstance().currentLevelScore = 0;
        GameDispatcher.getInstance().event(EventName.GAME_START,true);
        this.clearTimer();
        this.hide();
    }
    /* 旋转光圈 */
    private rotateHaloIcon():void{
        this.view.imgHalo.rotation += 1;
    }
    /* 清楚定时器 */
    private clearTimer():void{
        Laya.timer.clear(this,this.rotateHaloIcon);
    }
    /*异步保存游戏信息*/
    public saveGameMsg(): void{
        Log.e("------被调用了-----");
        let base_url = "";
        let authorization: string = Laya.LocalStorage.getItem("authorization");//用户token
        //let authorization = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlvbmlkIjoib1NjTkQ2WHVETk1lX3FzMUVqb0U0RVBfRjd3WSIsImlkIjoxNjk3NTA5OTQ3NTA1MDA4NjQxLCJleHAiOjE2OTQ4NDg5MzYsImlhdCI6MTY5NDU4OTczNn0.lspgudtxamXU_vLjh9j7Xs4k8q03YgHGq8MeUKaIDjg";
        //authorization = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1bmlvbmlkIjoib1NjTkQ2Uk1uRlFEVUxyZFg4ZGhSZDdLVHNqRSIsImlkIjoxNzAyODgxMTAyNjQ0MzI2NDAyLCJleHAiOjE2OTU1MjQ1MjUsImlhdCI6MTY5NTI2NTMyNX0.qvB_uFDiJ-jfHj_7xflSygBWtCgz1GWay02JG3bJq8o";
        let Happy_Eliminate_Game = JSON.parse(Laya.LocalStorage.getItem("Happy_Eliminate_Game"));//游戏信息

        //Log.w("Happy_Eliminate_Game的类型："+ typeof(Happy_Eliminate_Game));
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
        let url: string =  baseUrl +"/secure/updateGameMsg";
        var data1 = {
            "level": Happy_Eliminate_Game['level'],
            "score": Happy_Eliminate_Game['score'],
            "diamond": Happy_Eliminate_Game['diamond'],
            "currentLevelScore": Happy_Eliminate_Game['currentLevelScore']
        };
        var xhr = new XMLHttpRequest();
        xhr.withCredentials = true;
        
        xhr.addEventListener("readystatechange", function() {
            if(this.readyState === 4) {
                console.log(this.responseText);
                //let json_str = JSON.parse(this.responseText);
                Log.e("这是成功返回的值");
                //Log.e(json_str.code);
            }
        });
        
        xhr.open("POST", url);
        xhr.setRequestHeader("authorization", authorization);
        xhr.setRequestHeader("Content-Type", "application/json");
        xhr.send(JSON.stringify(data1) );
    }


 
 
}

