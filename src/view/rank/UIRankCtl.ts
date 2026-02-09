import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { RequestController } from "../../controller/RequestController";
import { RankItem } from "./RankItem";
import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";

export class UIRankCtl extends UIBaseCtl<ui.dialog.RankUI>{
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnClose,Laya.Event.CLICK,this.clickBtnClose,null],
            [GameDispatcher.getInstance(),EventName.UPDATE_RANK_LIST,this.updateRankList,null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/rank.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.RankUI;
    }
    protected onAdapter(w:number,h:number):void{
        let ratio:number = h / w;
        let scaleRatio:number = 1;
        if(ratio < 1.95){
            scaleRatio = 1 - (1.95 - ratio) * 0.5;
        }else{
            scaleRatio = 1;
        }
        this.view.content.scale(scaleRatio,scaleRatio);
    }
    protected onLoad():void{
        this.view.list.scrollBar.visible = false;
        this.view.list.itemRender = RankItem;
        //this.view.list.elasticEnabled = true;
        
    }
    protected onShow():void{
        this.view.list.visible = false;
        RequestController.getInstance().requestRankList();

    }
    /* 更新排行榜 */
    private updateRankList(data:any[]):void{
        this.view.list.array = data;
        this.view.list.visible = true;
    }
    /* 点击关闭按钮,关闭本页面 */
    private clickBtnClose():void{
        this.hide();
    }
    


 
 
}

