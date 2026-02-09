import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { UserModel } from "../../model/UserModel";
import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";
export class UIGameFailCtl extends UIBaseCtl<ui.dialog.GameFailUI>{
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnClose,Laya.Event.CLICK,this.onClose,null],
            [this.view.btnAgain,Laya.Event.CLICK,this.clickBtnAgain,null],
            [this.view.btnBattle,Laya.Event.CLICK,this.clickBtnBattle,null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/game_result.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.GameFailUI;
    }
    protected onAdapter(w:number,h:number):void{
       
    }
    protected onLoad():void{   
    }
    protected onShow():void{
        this.view.txtScore.text = UserModel.getInstance().score+UserModel.getInstance().currentLevelScore+"";
        PlatformAdapter.getInstance().showInterstitial();
    }
    /* 点击再来一局按钮,游戏重新开始 */
    private clickBtnAgain():void{
        UserModel.getInstance().currentLevelScore = 0;
        UserModel.getInstance().score = 0;
        GameDispatcher.getInstance().event(EventName.GAME_START);
        this.hide();
    }
    /* 点击发起挑战按钮/复活 */
    private clickBtnBattle():void{
        UserModel.getInstance().currentLevelScore = 0;
        GameDispatcher.getInstance().event(EventName.GAME_START,true);
        this.hide();
    }
    /* 点击关闭按钮,关闭本页面 */
    private onClose():void{
        UserModel.getInstance().currentLevelScore = 0;
        UserModel.getInstance().score = 0;
        this.hide();
        GameDispatcher.getInstance().event(EventName.CLOSE_GAME_VIEW);
    }
    


 
 
}

