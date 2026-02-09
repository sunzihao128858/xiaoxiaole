import { ui } from "../ui/layaMaxUI";
import { GameDispatcher } from "../event/EventDispatcher";
import { EventName } from "../event/EventName";

export class TestView extends ui.dialog.TestUI{
    constructor(){
        super();
        this.init();
    }

    private init():void{
        this.resize();
        this.addEvent();
    }

    private addEvent():void{
        Laya.stage.on(Laya.Event.RESIZE,this,this.resize);
    }
    private resize():void{
        this.height = Laya.stage.height;
        this.width = Laya.stage.width;
    }


}