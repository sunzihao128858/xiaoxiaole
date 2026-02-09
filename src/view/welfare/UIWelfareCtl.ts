import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { UserModel } from "../../model/UserModel";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { TimeUtil } from "../../core/utils/TimeUtil";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";
export class UIWelfareCtl extends UIBaseCtl<ui.dialog.WelfareUI>{
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnClose,Laya.Event.CLICK,this.clickBtnClose,null],
            [this.view.btnDraw,Laya.Event.CLICK,this.clickBtnDraw,null],
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/add_diamond.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.WelfareUI;
    }
    protected onAdapter(w:number,h:number):void{
       
    }

    protected onLoad():void{
        
    }
    protected onShow():void{
        this.view.img.scale(0,0);
        this.tweenAnimation();
        this.updateDraw();
        PlatformAdapter.getInstance().showInterstitial();
    }
    /* 每日领取更新 */
    private updateDraw():void{
        let drawTime = Laya.LocalStorage.getItem('drawTime');
        let isDraw = false;
        if(drawTime){
            console.log("11");
            isDraw = TimeUtil.isSameDay(parseInt(drawTime),Math.floor(new Date().getTime()/1000));
        }
        if(isDraw){
            this.view.btnDraw.disabled = true;
        }else{
            this.view.btnDraw.disabled = false;
        }
    }
    /* 缓动动画 */
    private async tweenAnimation():Promise<void>{
        await TweenUtil.toAsync(this.view.img,{scaleX:1.2,scaleY:1.2},300,null);
        await TweenUtil.toAsync(this.view.img,{scaleX:0.8,scaleY:0.8},150,null);
        await TweenUtil.toAsync(this.view.img,{scaleX:1,scaleY:1},150,null);
    }
    /* 点击领取按钮 */
    private clickBtnDraw():void{
        UserModel.getInstance().diamond += 5;
        Laya.LocalStorage.setItem('drawTime',Math.floor(new Date().getTime()/1000).toString())
        this.clickBtnClose();
    }
    /* 点击关闭按钮,关闭本页面 */
    private clickBtnClose():void{
        Laya.Tween.to(this.view.content,{scaleX:0,scaleY:0},200,null,Laya.Handler.create(this,function():void{
            this.view.content.scale(1,1);
            this.hide();
        }));
        
    }
    


 
 
}

