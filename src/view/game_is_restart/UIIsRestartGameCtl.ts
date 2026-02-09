import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { UserModel } from "../../model/UserModel";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { UIMgr } from "../../core/ui/UIMgr";
import { UIDefine } from "../UIDefine";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";
export class UIIsRestartGameCtl extends UIBaseCtl<ui.dialog.IsRestartGameUI>{
    private dataArr:number[][];
    private isEnterGame:boolean = true;
    private isContinue:boolean = false;
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnClose,Laya.Event.CLICK,this.clickBtnClose,null],
            [this.view.btnRestart,Laya.Event.CLICK,this.clickBtnRestart,null],
            [this.view.btnContinue,Laya.Event.CLICK,this.clickBtnContinue,null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/add_diamond.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.IsRestartGameUI;
    }
    protected onAdapter(w:number,h:number):void{
       
    }

    protected onLoad():void{
        
    }
    protected onShow():void{
        this.view.img.scale(0,0);
        this.tweenAnimation();
        PlatformAdapter.getInstance().showInterstitial();
    }
    /* 缓动动画 */
    private async tweenAnimation():Promise<void>{
        await TweenUtil.toAsync(this.view.img,{scaleX:1.2,scaleY:1.2},300,null);
        await TweenUtil.toAsync(this.view.img,{scaleX:0.8,scaleY:0.8},150,null);
        await TweenUtil.toAsync(this.view.img,{scaleX:1,scaleY:1},150,null);
    }
    /* 点击重新开始按钮 */
    private clickBtnRestart():void{
        UserModel.getInstance().level = 1;
        UserModel.getInstance().score = 0;
        this.isContinue = false;
        this.isEnterGame = true;
        this.clickBtnClose();
    }
    /* 点击继续按钮 */
    private clickBtnContinue():void{
        this.dataArr = UserModel.getInstance().dataArr;
        this.isContinue = true;
        this.isEnterGame = true;
        if(this.dataArr != null){
            this.moveToBottom();
        }
        this.clickBtnClose();
    }
    /* 点击关闭按钮,关闭本页面 */
    private clickBtnClose():void{
        Laya.Tween.to(this.view.content,{scaleX:0,scaleY:0},200,null,Laya.Handler.create(this,function():void{
            this.view.content.scale(1,1);
            this.hide();
            if(this.isEnterGame){
                UIMgr.show(UIDefine.UIGameCtl,this.isContinue);
            }
            this.isEnterGame = false;
           
        }));
    }
    private moveToBottom():void{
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
            }
        }
        this.moveToLeft();
    }
    private moveToLeft():void{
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
            return;
        }
        for(let j:number = 0; j <= 9; j++){//找要缓动的第一个星星位置
            if(this.dataArr[9][j] > 0 && j > sEmptyJ){
                sStarJ = j;
                break
            }
        }
        if(sStarJ < sEmptyJ){//空位置全部在右边,,直接结束,不用缓动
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
            }
        }
    }
     
}

