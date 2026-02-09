import { GameDispatcher } from "../../event/EventDispatcher";
import { EventName } from "../../event/EventName";

export class Star extends Laya.Sprite {
    private icon:Laya.Image;
    private static poolList:Star[] = [];
    constructor() {
        super();
        this.icon = new Laya.Image();
        this.icon.anchorX = 0.5;
        this.icon.anchorY = 0.5;
        this.icon.skin = "res/ui/icon/icon1.png";
        this.addChild(this.icon);
    }
    /* 创建星星 */
    public static CreateStar():Star{
        if(Star.poolList.length <= 0){
            return new Star();
        }else{
            return Star.poolList.pop();
        }
    }
    /* 从x1,y1坐标移动到x2,y2 */
    public posMoveToPos(x1:number,y1:number,x2:number,y2:number,delay:number = 0):void{
        this.pos(x1,y1);
        let distance:number = Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
        let time:number = distance / 0.9;
        Laya.Tween.to(this,{x:x2,y:y2},time,null,Laya.Handler.create(this,function():void{
            GameDispatcher.getInstance().event(EventName.START_ADD_TIMER);
            this.recover();
        }),delay);
    }
    /* 回收 */
    private  recover():void{
        this.removeSelf();
        Star.poolList.push(this);
    }
}