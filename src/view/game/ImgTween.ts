import { AudioManager } from "../../core/mvc/AudioManager";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { ParadeType } from "./ParadeType";
/* 用于游戏里飘good、great、amazing..... */
export class ImgTween{
    private static poolList:Laya.Image[] = [];
    /* 创建图片 */
    public static createImg(count:number):Laya.Image{
        let type:ParadeType;
        if(count >= 12){
            type = ParadeType.Excellent;
            AudioManager.getInstance().playSound("excellent");
        }else if(count >= 7){
            type = ParadeType.Amazing;
            AudioManager.getInstance().playSound("amazing");
        }else if(count >= 5){
            type = ParadeType.Great;
            AudioManager.getInstance().playSound("great");
        }else if(count >= 4){
            type = ParadeType.Good;
            AudioManager.getInstance().playSound("good");
        }
        let img:Laya.Image ;
        if(ImgTween.poolList.length <= 0){
            img = new Laya.Image();
            img.anchorX = 0.5;
            img.anchorY = 0.5;
        }else{
            img = this.poolList.pop();
        }
        img.skin = "res/ui/game/parade_img" + type + ".png";
        img.scale(2,2);
        return img;
    }
    /* 播放缓动 */
    public static async playTween(img:Laya.Image):Promise<void>{
        await TweenUtil.toAsync(img,{scaleX:1,scaleY:1},300,null);
        await TweenUtil.delay(img,100);
        img.visible = false;
        await TweenUtil.delay(img,100);
        img.visible = true;
        await TweenUtil.delay(img,100);
        img.visible = false;
        await TweenUtil.delay(img,100);
        img.visible = true;
        await TweenUtil.delay(img,100);
        img.visible = false;
        await TweenUtil.delay(img,100);
        img.visible = true;
        ImgTween.recover(img);
    }
    /* 回收 */
    private static recover(img:Laya.Image):void{
        img.removeSelf();
        img.scale(2,2);
        ImgTween.poolList.push(img);
    }
    

}
