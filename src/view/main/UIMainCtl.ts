import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { StarPanel } from "../game/StarPanel";
import { EliminateAlgorithm } from "../../logic/EliminateAlgorithm";
import { UIMgr } from "../../core/ui/UIMgr";
import { UIDefine } from "../UIDefine";
import { GameScript } from "../scripts/GameScript";
import { GameDispatcher } from "../../event/EventDispatcher";
import { UserModel } from "../../model/UserModel";
import { EventName } from "../../event/EventName";
import { AudioManager } from "../../core/mvc/AudioManager";
import { RequestController } from "../../controller/RequestController";
import { StringUtil } from "../../core/utils/StringUtil";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";


export class UIMainCtl extends UIBaseCtl<ui.dialog.MainUI>{
  
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnStart,Laya.Event.CLICK,this.clickBtnStart,null],
            [this.view.btnRank,Laya.Event.CLICK,this.clickBtnRank,null],
            [this.view.btnWelfare,Laya.Event.CLICK,this.clickBtnWelfare,null],
            [this.view.btnAdd,Laya.Event.CLICK,this.clickBtnAdd,null],
            [this.view.btnSound,Laya.Event.CLICK,this.clickBtnSound,null],
            [this.view.btnRank,Laya.Event.CLICK,this.clickBtnRank,null]
           //[GameDispatcher.getInstance(),EventName.UPDATE_DIAMOND,this.updateDiamondUI,null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/main.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.MainUI;
    }
    protected onAdapter(w:number,h:number):void{
        let ratio:number = h / w;
        let scaleRatio:number = 1;
        if(ratio <=  1.93){
            scaleRatio = 1 - (1.93 - ratio) * 0.8;
            this.view.imgBottom.bottom = -(1.93 - ratio) * 100 * 2;
        }else{
            this.view.imgBottom.bottom = 0;
            scaleRatio = 1;
        }
        this.view.imgTitle.scale(scaleRatio,scaleRatio);
        // this.view.icon.scale(scaleRatio,scaleRatio);
        console.log(ratio);
    }
    protected onLoad():void{
        AudioManager.getInstance().playMusic("bgm");
    }
    protected onShow():void{
        //this.updateDiamondUI();
        this.updateSoundUI();
        PlatformAdapter.getInstance().showInterstitial();
    }
    /* 更新钻石UI */
    private updateDiamondUI():void{
        console.error("--UIMainCtl--updateDiamondUI--");
        //this.view.txtDiamond.text = StringUtil.numformat(UserModel.getInstance().diamond);
    }
    /* 点击开始按钮 */
    private clickBtnStart():void{
        if(RequestController.getInstance().isNewUser()){//是否是新用户
            UIMgr.show(UIDefine.UIGameCtl,false);
        }else{
            UIMgr.show(UIDefine.UIIsRestartGameCtl);
        }
    }
    /* 点击排行榜按钮 */
    private clickBtnRank():void{
        // UIMgr.show(UIDefine.UIRankCtl);
        UIMgr.show(UIDefine.UIWelfareCtl);
    }
    /* 点击福利按钮 */
    private clickBtnWelfare():void{
        UIMgr.show(UIDefine.UIWelfareCtl);
    }
    private clickBtnAdd():void{
        UIMgr.show(UIDefine.UIAddDiamondCtl);
    }
    /* 点击声音按钮 */
    private clickBtnSound():void{
        AudioManager.getInstance().isMute = !AudioManager.getInstance().isMute;
        this.updateSoundUI();
    }
    /* 更新声音UI */
    private updateSoundUI():void{
        if(AudioManager.getInstance().isMute){
            this.view.btnSound.skin = "res/ui/main/btn_sound2.png";
        }else{
            this.view.btnSound.skin = "res/ui/main/btn_sound1.png";
        }
    }


 
 
}

