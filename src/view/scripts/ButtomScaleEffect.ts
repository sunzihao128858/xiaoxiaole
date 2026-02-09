export default class ButtonScaleEffect extends Laya.Script {
    /** @prop {name:是否开启缩放效果, tips:"", type:Bool, default:true}*/
    public enabledScale: boolean = true;
    /** @prop {name:缩放时间（毫秒）,type:sNumber,min:10, max:1000, default:100}*/
    public scaleTime:number = 100;
    /** @prop {name:缩放倍数, tips:"", type:Number, default:1.2}*/
    public scaleNum: number = 0.8;
    // 更多参数说明请访问: https://ldc2.layabox.com/doc/?nav=zh-as-2-4-0
    
    private baseScaleX:number = 1;
    private baseScaleY:number = 1;
    private tweenScale:Laya.Tween;
    private parent:Laya.Image;
    constructor() { super(); }

    onAwake(){
       this.baseScaleX = (<Laya.Sprite>this.owner).scaleX;
       this.baseScaleY = (<Laya.Sprite>this.owner).scaleY;
    }

    onEnable(): void {
    }

    onDisable(): void {
    }

    onMouseDown():void{
        Laya.Tween.clearAll(this.owner);
        if(this.enabledScale == false){
            return;
        }
        if(this.tweenScale){
            Laya.Tween.clear(this.tweenScale);
        }
        this.tweenScale = Laya.Tween.to(this.owner, {scaleX:this.scaleNum * this.baseScaleX, scaleY:this.scaleNum * this.baseScaleY}, this.scaleTime, null, Laya.Handler.create(this, ()=>{
            this.tweenScale = null;
        }));
    }

    onMouseUp():void{
        this.scaleBack();
    }

    onMouseOut():void{
        this.scaleBack();
    }

    onMouseOver():void{
        this.scaleBack();
    }

    scaleBack():void{
        if(this.enabledScale == false){
            return;
        }

        if(this.tweenScale){
            Laya.Tween.clear(this.tweenScale);
        }
        this.tweenScale = Laya.Tween.to(this.owner, {scaleX:this.baseScaleX, scaleY:this.baseScaleY}, this.scaleTime / 2, null, Laya.Handler.create(this, ()=>{
            this.tweenScale = null;
        }));
    }
}