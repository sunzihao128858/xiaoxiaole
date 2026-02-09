import { LayerMgr } from "../../core/ui/LayerMgr";

export class FlyText{
    static FlY_TEXT_INSTANCE = "FlY_TEXT_INSTANCE";
    static layer:Laya.Sprite = null;
    static fly(msg:string, pos:Laya.Point, font:string){
        if(this.layer == null){
            this.layer = LayerMgr.getLayer(LayerMgr.LAYER_TIPS);
        }

        let label = Laya.Pool.getItem(FlyText.FlY_TEXT_INSTANCE + font);
        if(!label){
            label = new Laya.Label();
            label.anchorX = 0.5;
            label.anchorY = 0.5;
            label.align = "center";
            label.valign = "middle";
            label.font = font;
        }
        
        label.text = msg;
        this.layer.addChild(label);
        label.pos(pos.x, pos.y);
        Laya.Tween.to(label, {y:pos.y - 100}, 500, null, Laya.Handler.create(this, this.onFlyEnd, [label]));
        
    }

    static onFlyEnd(label:Laya.Label){
        label.removeSelf();
        Laya.Pool.recover(FlyText.FlY_TEXT_INSTANCE + label.font, label);
    }
}