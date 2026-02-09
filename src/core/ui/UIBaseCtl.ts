import { LayerMgr } from "./LayerMgr";
import { UIMgr, UIShowOption } from "./UIMgr";

/**
 * 继承该类可通过UIMgr控制生命周期*/
export abstract class UIBaseCtl<T extends Laya.View>{
    private _view:T;
    private _isLoadFinish:boolean = false;  //是否加载完成

    public get view():T{
        return this._view;
    }

    //抽象方法 UI事件列表
    protected abstract uiEventList():Array<[Laya.EventDispatcher, string, Function, Array<any>]>;
    //抽象方法 UI依赖的资源列表
    protected abstract uiResList():Array<string>;
    //抽象方法 UI类
    protected abstract uiView():typeof Laya.View;

    // //虚方法 UI资源加载前调用
    // protected onPreLoad():void{}

    //虚方法 UI加载完调用
    protected onLoad():void{}

    //虚方法 UI显示时调用
    protected onShow(argc:any):void{}
    //虚方法 UI隐藏时调用
    protected onHide():void{}

    //虚方法 自适应调用
    protected onAdapter(w:number, h:number):void{}

    private _preloadingCallback:Function;
    public preloading(callback){
        this._preloadingCallback = callback;
        this.load(false, null);
    }

    public show(argc:any = null):void{
        if(this._isLoadFinish == false){
            this.load(true, argc);
        }else{
            this.view.zOrder = UIMgr.getNextLayerZOrder(LayerMgr.LAYER_DIALOG);
            this.view.visible = true;
            this.onAdapter(Laya.stage.width, Laya.stage.height);
            //监听事件
            this.onUIEvent();
            //触发onShow
            this.onShow(argc);
        }
    }

    public hide():void{
        this.view.visible = false;
        this.offUIEvent();
        this.onHide();
    }

    // public destroy():void{
    //     super.destroy();
    //     this.offUIEvent();
    // }

    public load(isShowView:boolean = false, argc:any):void{
        let urls = this.uiResList();
        if(urls.length == 0){
            this.loadComplete(isShowView, argc);
        }else{
            Laya.loader.load(this.uiResList(), Laya.Handler.create(this, this.loadComplete, [isShowView, argc]));
        }
    }

    private loadComplete(isShowView, argc):void{
        let layer = LayerMgr.getLayer(LayerMgr.LAYER_DIALOG);
        let clazz = this.uiView();
        this._view = new clazz() as T;
        layer.addChild(this._view)
        this._isLoadFinish = true;
        this.onLoad();
        this.onSizeChange();

        if(isShowView){
            this.show(argc);
        }else{
            this._view.zOrder = 0;
            this._view.visible = false;
        }

        if(this._preloadingCallback){
            this._preloadingCallback();
        }
    }

    private onUIEvent():void{
        Laya.stage.on(Laya.Event.RESIZE, this, this.onSizeChange)
        let list = this.uiEventList();
        for (let i = 0; i < list.length; i++){
            let item = list[i];
            item[0].on(item[1], this, item[2], item[3]);
        }
    }

    private offUIEvent():void{
        Laya.stage.off(Laya.Event.RESIZE, this, this.onSizeChange)
        let list = this.uiEventList();
        for(let i = 0; i < list.length; i++){
            let item = list[i]
            item[0].off(item[1], this, item[2]);
        }
    }

    private onSizeChange(){
        let width = Laya.stage.width;
        let height = Laya.stage.height;
        this.view.width = width;
        this.view.height = height;
        this.onAdapter(width, height);
    }
}