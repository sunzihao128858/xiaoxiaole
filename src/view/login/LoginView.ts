import { LayerMgr } from "../../core/ui/LayerMgr";
import { ui } from "../../ui/layaMaxUI";

export class LoginView extends ui.dialog.LoginUI{
    private static view = null;
    static showLoginView(){
        if(this.view == null){
            this.view = new LoginView();
            LayerMgr.getLayer(LayerMgr.LAYER_DIALOG).addChild(this.view);
        }

        LoginView.view.show(false, false);
    }

    constructor(){
        super();
        this.init();
    }

    private init():void{
        this.resize();
        Laya.stage.on(Laya.Event.RESIZE,this,this.resize);
    }

    static closeLoginView(){
        LoginView.view.close();
    }

    private resize():void{
        this.height = Laya.stage.height;
        this.width = Laya.stage.width;
        let ratio:number = this.height/this.width;
    }
}