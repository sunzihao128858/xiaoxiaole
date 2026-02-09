import { EventName } from "../../event/EventName";
import { UIMainCtl } from "../../view/main/UIMainCtl";

import { Log } from "../log/Log";
import { LayerMgr } from "./LayerMgr";
import {UIBaseCtl} from "./UIBaseCtl";


export class  UIShowOption {
    layer
}

export class UIMgr{
    private static _uiClassMap:Map<string, any> = new Map();
    private static _uiBaseCtlMap:Map<string, UIBaseCtl<Laya.View>> = new Map();
    private static _uiLayerZOrderMap:Map<number, number> = new Map();
    private static _currentWindow:UIBaseCtl<Laya.View> = null;
    private static _dialogList:Array<any> = [];
    private static _dialogMask:Laya.Image;
    /**
     * 打开一个UI
     * @param clazz UI类
     * @param option
     * @param argc
     */
    public static show(uiname:string, argc?:any, option?:UIShowOption){
        let clazz = this._uiClassMap.get(uiname);
        if(clazz == null){
            Log.l("UI--"+uiname+"未注册", "UIMgr");
            return;
        }
        let name = clazz.name;
        let ctl = this._uiBaseCtlMap.get(name);
        if(!ctl){
            ctl = new clazz();
            this._uiBaseCtlMap.set(name, ctl);
        }
        Log.l("显示UI "+name, "UIMgr")
        /*调用安卓获取token*/
        // var bridge =  (window as any).PlatformClass.createClass("demo.JSBridge");
        // bridge.call("getUserMsg2","js的值");

        ctl.show(argc);
    }

    public static hide(uiname:string){
        let clazz = this._uiClassMap.get(uiname);
        if(clazz == null){
            Log.l("UI--"+uiname+"未注册", "UIMgr");
            return;
        }
        let name = clazz.name;
        let ctl = this._uiBaseCtlMap.get(name);
        if(ctl){
            Log.l("隐藏UI "+name, "UIMgr")
            ctl.hide();
        }
    }

    public static preloadingUI(list:Array<string>, complete:Laya.Handler = null, process:Laya.Handler = null){
        let num = list.length;
        for(let i = 0; i < num; i++){
            let name = list[i];
            let clazz = this._uiClassMap.get(name);
            if(clazz == null){
                Log.l("UI--"+name+"未注册", "UIMgr");
                num--;
                
            }

            let ctl = this._uiBaseCtlMap.get(name);
            if(!ctl){
                ctl = new clazz();
                this._uiBaseCtlMap.set(name, ctl);
                ctl.preloading(()=>{
                    num--;
                    if(num == 0){
                        complete && complete.run();
                    }
                    process && process.runWith((list.length - num) / list.length);
                })
            }
        }
    }

    public static registerUI(key:string, clazz:any, isLoad:boolean = false){
        if(this._uiClassMap.has(key)){
            Log.l("重复注册UI" + key);
        }else{
            this._uiClassMap.set(key, clazz);
        }
    }

    //显示窗口
    // public static showWindow(clazz:any, argc?:any){
    //     if(this._currentWindow != null){
    //         this._currentWindow.hide();
    //     }
    //     let option = new UIShowOption();
    //     option.layer = LayerMgr.LAYER_MAIN;
    //     this.show(clazz, argc, option)
    // }

    //显示对话框
    // public static showDialog(uiname:string, argc?:any){
    //     if(this._dialogMask == null){
    //         this._dialogMask = new Laya.Image();
    //         let layer = LayerMgr.getLayer(LayerMgr.LAYER_DIALOG);
    //         layer.addChild(this._dialogMask);
    //         this._dialogMask.graphics.drawRect(0,0, 750, 2000, "#000000");
    //         this._dialogMask.alpha = 0.5;
    //     }
        
    //     //如果之前有对话框，先关闭
    //     if(this._dialogList.length > 0){
    //         this._dialogList[this._dialogList.length].hide();
    //     }
    //     this._dialogList.push(this._dialogList);
    //     this._dialogMask.visible = true;
    //     this._dialogMask.zOrder = this.getNextLayerZOrder(LayerMgr.LAYER_DIALOG);
    //     this.show(uiname, argc);
    // }

    //加载页
    public static showLoading(){}
    public static hideLoading(){}

    //Toast 
    public static showToast(){}
    public static hideToast(){}

    //MessageBox
    public static showMessageBox(){}
    public static hideMessageBox(){}

    //背景
    public static loadBG(url:string){
        let l_bg = LayerMgr.getLayer(LayerMgr.LAYER_BG);
        let bg:Laya.Image = l_bg.getChildByName("bg") as Laya.Image;
        if(bg == null){
            bg = new Laya.Image();
            l_bg.addChild(bg);
            bg.name = "bg";
            bg.bottom = 0;
        }

        bg.skin = url;
    }

    public static getNextLayerZOrder(l:number):number{
        let z = this._uiLayerZOrderMap.get(l);
        if(z){
            this._uiLayerZOrderMap.set(l, ++z);
            return z;
        }else{
            this._uiLayerZOrderMap.set(l, 1);
            return 1;
        }
    }
}