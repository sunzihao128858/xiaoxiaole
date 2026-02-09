import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { StarPanel } from "../game/StarPanel";
import { EliminateAlgorithm } from "../../logic/EliminateAlgorithm";
import { GameScript } from "../scripts/GameScript";
import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";
import { UserModel } from "../../model/UserModel";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { UIMgr } from "../../core/ui/UIMgr";
import { UIDefine } from "../UIDefine";
import { PropType } from "./PropType";
import { Message } from "../message/Message";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";


export class UIGameCtl extends UIBaseCtl<ui.dialog.GameUI>{
    private gameScript:GameScript;
    private starPanel:StarPanel;
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnDebug1,Laya.Event.CLICK,this.onDebug,[1]],
            [this.view.btnDebug2,Laya.Event.CLICK,this.onDebug,[2]],
            [this.view.btnClose,Laya.Event.CLICK,this.clickBtnClose,null],
            // [this.view.btnRefresh,Laya.Event.CLICK,this.clickBtnRefresh,null],
            // [this.view.btnHammer,Laya.Event.CLICK,this.clickBtnHammer,null],
            // [this.view.btnStick,Laya.Event.CLICK,this.clickBtnStick,null],
            [this.view.myBtn,Laya.Event.CLICK,this.clickMyBtn,null],
            [this.view.txtHammerCancel,Laya.Event.CLICK,this.clickTxtHanmmerCancel,null],
            [this.view.txtStickCancel,Laya.Event.CLICK,this.clickTxtStickCancel,null],
            [this.view.btnCloseStickBox,Laya.Event.CLICK,this.clickBtnCloseStickBox,null],
            [GameDispatcher.getInstance(),EventName.UPDATE_LEVEL,this.updateLevelUI,null],
            //[GameDispatcher.getInstance(),EventName.UPDATE_DIAMOND,this.updateDiamondUI,null],
            [GameDispatcher.getInstance(),EventName.GAME_START,this.startGame,null],
            [GameDispatcher.getInstance(),EventName.CLOSE_GAME_VIEW,this.onClose,null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/game.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.GameUI;
    }
    protected onAdapter(w:number,h:number):void{
        this.view.txtLevel2.y = h / 2;
        this.view.txtGoal2.y = h / 2 + 50;
    }

    protected onLoad():void{
        this.initStarPanel();
        this.gameScript = GameScript.getInstance();
        this.gameScript.reisterView(this.view);
    }
    /* 初始化星星面板 */
    private initStarPanel():void{
        this.starPanel = new StarPanel(this.view);
        this.starPanel.x = 15;
        this.view.panelNode.addChild(this.starPanel);
    }
    protected onShow(isContinue:boolean):void{
        this.startGame(isContinue);
        PlatformAdapter.getInstance().showInterstitial();
        PlatformAdapter.getInstance().showBanner();
    }
    protected onHide():void{
        PlatformAdapter.getInstance().hideBanner();
    }
    /* 游戏开始 */
    private startGame(isContinue:boolean = false):void{
        if(!isContinue){
            UserModel.getInstance().currentLevelScore = 0;
        }
        this.updateLevelUI();
        /*this.updateDiamondUI();*/
        this.updateGoalUI();
        this.gameScript.startGame(isContinue);
        this.playStartTween();
        this.starPanel.startGame(isContinue);
    }
    /* 播放开始游戏的缓动 */
    private async playStartTween():Promise<void>{
        this.view.txtLevel2.x = 1200;
        this.view.txtGoal2.x = 1200;
        TweenUtil.toAsync(this.view.txtGoal2,{x:375},400,null);
        await TweenUtil.toAsync(this.view.txtLevel2,{x:375},300,null);
        await TweenUtil.delay(this.view.txtGoal2,500);
        TweenUtil.toAsync(this.view.txtLevel2,{x:-400},300,null);
        TweenUtil.toAsync(this.view.txtGoal2,{x:-400},300,null);
    }
    /* 刷新UI,钻石数量 */
    private updateDiamondUI():void{
        //this.view.txtDiamond.text = UserModel.getInstance().diamond + "";
        console.error("--UIGameCtl--updateDiamondUI--");
    }
    /* 刷新UI,关卡等级 */
    private updateLevelUI():void{
        this.view.txtLevel.text = "关卡：" + UserModel.getInstance().level;
        this.view.txtLevel2.text = "关卡：" + UserModel.getInstance().level;
        this.view.level_lable.text = "level: " + UserModel.getInstance().level;
    }
    /* 刷新UI,目标 */
    private updateGoalUI():void{
        this.view.txtGoal.text = "目标" + UserModel.getInstance().getLevelGoalScore(UserModel.getInstance().level);
        this.view.txtGoal2.text = "目标" + UserModel.getInstance().getLevelGoalScore(UserModel.getInstance().level);
        
    }
    /* 点击刷新按钮,打乱面板星星 */
    private clickBtnRefresh():void{
        let diamond:number = UserModel.getInstance().diamond;
        if(diamond < 50){
            Message.show("钻石不足");
            UIMgr.show(UIDefine.UIAddDiamondCtl);
        }else{
            this.gameScript.shufflePanel();
        }   
    }
    
    /*点击我的按钮*/
    private clickMyBtn():void{
        console.info("我被调用了");
        // var bridge =  (window as any).PlatformClass.createClass("demo.JSBridge");
        // bridge.call("mineClick")     
        
    }
    /* 点击锤子按钮 */
    private clickBtnHammer():void{
        let diamond:number = UserModel.getInstance().diamond;
        if(diamond < 50){
            Message.show("钻石不足");
            UIMgr.show(UIDefine.UIAddDiamondCtl);
        }else{
            this.gameScript.eliminateOneStar();
        }
    }
    /* 点击魔法棒按钮 */
    private clickBtnStick():void{
        let diamond:number = UserModel.getInstance().diamond;
        if(diamond < 50){
            Message.show("钻石不足");
            UIMgr.show(UIDefine.UIAddDiamondCtl);
        }else{
            this.gameScript.replaceOneStar();
        }
    }
    /* 点击取消锤子道具文本 */
    private clickTxtHanmmerCancel():void{
        this.gameScript.setPropType(PropType.None);
        this.view.hammerBox.visible = false;
    }
    /* 点击取消魔杖道具文本 */
    private clickTxtStickCancel():void{
        this.gameScript.setPropType(PropType.None);
        this.view.stickBox1.visible = false;
        this.view.stickBox2.visible = false;
    }
    /* 点击关闭魔杖按钮 */
    private clickBtnCloseStickBox():void{
        this.gameScript.setPropType(PropType.None);
        this.view.stickBox1.visible = false;
        this.view.stickBox2.visible = false;
    }
    /* 点击关闭按钮 */
    private clickBtnClose():void{
        this.onClose();
    }
    private onClose():void{
        this.hide();
    }
    private onDebug(value:number):void{
        if(value == 1){
            console.log(EliminateAlgorithm.getInstance().getDataArr());
        }
    }


 
 
}

