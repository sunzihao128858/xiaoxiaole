import { LayerMgr } from "../../core/ui/LayerMgr";
import { ui } from "../../ui/layaMaxUI";

export class LoadingView extends ui.dialog.LoadingUI{
    private static view:LoadingView = null;
    private isOpen:boolean = false;
    public static progress(p:number, msg:string = ""):void{
        if(this.view == null){
            this.view = new LoadingView();
            LayerMgr.getLayer(LayerMgr.LAYER_TIPS).addChild(this.view);
        }

        this.view.setProgress(p, msg);
    }

    constructor(){
        super();
        this.init();       
    }

    private init():void{
        this.resize();
        Laya.stage.on(Laya.Event.RESIZE,this,this.resize);
        Laya.timer.loop(100,this,this.rotateImg);
    }

    private rotateImg():void{
        this.imgLoading.rotation += 15;
    }

  

    private setProgress(p:number, msg = ""):void{
        if(p == 100){
            this.isOpen = false;
            Laya.Dialog.lock(false);
            LoadingView.view.close();
        }else{
            if(this.isOpen == false){
                this.isOpen = true;
                Laya.Dialog.lock(true);
                LoadingView.view.show(false, false);
            }
            
            LoadingView.view.txtProcess.text = "资源加载中...";//"Loading " + Math.floor(p) + "%";
           
        }
    }

    private closeView():void{
        if(this.parent){
            this.removeSelf();
        }
        Laya.timer.clear(this,this.rotateImg)
    }

   
    private resize():void{
        this.height = Laya.stage.height;
        this.width = Laya.stage.width;
        this.imgLoading.y = this.height / 2;
        this.txtProcess.y = this.height / 2 + 100;
    
    }
}