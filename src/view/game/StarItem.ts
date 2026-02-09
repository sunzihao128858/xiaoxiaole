import { TweenUtil } from "../../core/utils/TweenUtil";
import { ui } from "../../ui/layaMaxUI";
import { RankItem } from "../rank/RankItem";
export class StarItem extends ui.view.StarItemUI{
    public static poolList:StarItem[] = [];//对象池
    public id:number = 1;//黄、蓝、红、绿、紫颜色
    constructor(){
        super();
    }
    /* 生成一个StarItem对象 */
    public static createStarItem():StarItem{
        return new StarItem();
        // if(StarItem.poolList.length <= 0){
        //     return new StarItem();
        // }else{
        //     return StarItem.poolList.pop();
        // }
    }
    /* 缩放动画 */
    public async scaleAnimation(time:number = 50):Promise<void>{
        Laya.Tween.clearAll(this.icon);
        await TweenUtil.toAsync(this.icon,{scaleX:0.8,scaleY:0.8},time,null);
        await TweenUtil.toAsync(this.icon,{scaleX:1,scaleY:1},time,null);
    }

    public async continueScaleAnimation(time:number = 600){
        await TweenUtil.toAsync(this.icon,{scaleX:0.8,scaleY:0.8},time,null);
        await TweenUtil.toAsync(this.icon,{scaleX:1,scaleY:1},time,null);
        this.continueScaleAnimation();
    }

    /* 移动到某位置 */
    public movePostion(x:number,y:number,time:number,delayTime:number = 0){
        Laya.Tween.to(this,{x:x,y:y},time,null,null,delayTime);
    }

    /* 设置id,代表颜色 */
    public setId(value:number):void{
        if(value <= 0){
            return;
        }
        this.id = value;
        this.icon.skin = "res/ui/icon/star" + this.id + ".png";
    }

    public clearScaleAnimation():void{
        Laya.Tween.clearAll(this.icon);
    }
    /* 回收 */
    public recover():void{
        this.destroy();
        // Laya.Tween.clearAll(this.icon);
        // this.removeSelf();
        // this.icon.scale(1,1);
        // this.id = 1;
        // StarItem.poolList.push(this);
    }
}