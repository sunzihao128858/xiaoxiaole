import { LoginView } from "../../view/login/LoginView";
import { UIBaseCtl } from "./UIBaseCtl";

export class TestCtl extends UIBaseCtl<LoginView>{
    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [];
    }
    protected uiResList(): string[] {
        throw [];
    }
    protected uiView(): typeof Laya.View {
        return LoginView;
    }
    
    protected onShow(){
        this.view.bg.visible = false;
    }
}