export class LayerMgr{
    /** 框架层级不可变更 */
    public static LAYER_BG:number = 0;          //背景层
    public static LAYER_MAIN:number = 100;      //主ui层
    public static LAYER_DIALOG:number = 1000;   //弹窗层
    public static LAYER_TIPS:number = 2000;     //提示层
    /** 自定义层级 */


    private static layerMap:Map<number, Laya.Sprite> = new Map();

    public static getLayer(layer:number):Laya.Sprite{
        let l = this.layerMap.get(layer);
        if (l){
            return l;
        }
        l = new Laya.Sprite();
        l.name = "LayerMgr_" + layer;
        Laya.stage.addChild(l);
        l.zOrder = layer;
        this.layerMap.set(layer, l);
        return l;
    }
}