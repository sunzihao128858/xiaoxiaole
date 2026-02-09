import { ui } from "../../ui/layaMaxUI";
import { UIBaseCtl } from "../../core/ui/UIBaseCtl";
import { UserModel } from "../../model/UserModel";
import { TweenUtil } from "../../core/utils/TweenUtil";
import { PlatformAdapter } from "../../sdk/PlatformAdapter";
import { AppConfig } from "../../AppConfig";
export class UIAddDiamondCtl extends UIBaseCtl<ui.dialog.AddDiamondUI>{



   

    protected uiEventList(): [Laya.EventDispatcher, string, Function, any][] {
        return [
            [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
            [this.view.btnShare, Laya.Event.CLICK, this.clickBtnShare, null],
            [this.view.btnWatch, Laya.Event.CLICK, this.clickBtnWatch, null]
        ];
    }
    protected uiResList(): string[] {
        return [
            "res/atlas/res/ui/add_diamond.atlas"
        ];
    }
    protected uiView(): typeof Laya.View {
        return ui.dialog.AddDiamondUI;
    }
    protected onAdapter(w: number, h: number): void {

    }

    protected onLoad(): void {

    }
    protected onShow(): void {
        this.view.img.scale(0, 0);
        this.tweenAnimation();
        // if(Math.random() > 0.5){
        //     this.view.btnShare.visible = true;
        //     this.view.btnWatch.visible = false;
        // }else{
        this.view.btnShare.visible = false;
        this.view.btnWatch.visible = true;
        // }
        PlatformAdapter.getInstance().showInterstitial();
    }
    /* 缓动动画 */
    private async tweenAnimation(): Promise<void> {
        await TweenUtil.toAsync(this.view.img, { scaleX: 1.2, scaleY: 1.2 }, 300, null);
        await TweenUtil.toAsync(this.view.img, { scaleX: 0.8, scaleY: 0.8 }, 150, null);
        await TweenUtil.toAsync(this.view.img, { scaleX: 1, scaleY: 1 }, 150, null);
    }
    /* 点击分享按钮 */
    private clickBtnShare(): void {
        UserModel.getInstance().diamond += 5;
        this.clickBtnClose();
    }

    public static getAndroidUpdateEcpm(): void{
        /*获取用户相关信息*/
        let appName = Laya.LocalStorage.getItem("appName")
        let authorization = Laya.LocalStorage.getItem("authorization")
        /*确定是那个基础URL*/
        let baseURLNumber= AppConfig.baseURLBool;
        let baseUrl = "";
        if (baseURLNumber == 1) {
            baseUrl = AppConfig.baseUrlLocal;
        }else if(baseURLNumber == 2){
            baseUrl = AppConfig.baseUrlTest;
        }else if(baseURLNumber == 3){
            baseUrl = AppConfig.baseUrlOnline;
        }
        if(appName != null && authorization != null){
            let url2: string = baseUrl + "/game/showGameEcpm?authorization="+authorization+"&appName="+appName;
            let xhr: Laya.HttpRequest = new Laya.HttpRequest();
            xhr.http.timeout = 10000; //设置超时时间
            xhr.send(url2, null, "get");
            xhr.once(Laya.Event.COMPLETE, this, (json) => {
                console.log(json);
                let data = JSON.parse(json);
                if (data.code == 1) {
                    console.log("返回值data:"+ data.code);
                    console.log("返回值data:"+ data.data.score);
                    console.log("返回值data:"+ data.msg);
                    Laya.LocalStorage.setItem("score",data.data.score + "");
                    console.log("score:"+Laya.LocalStorage.getItem("score")); 
                } else {
                    Laya.LocalStorage.setItem("score",0 + "");
                }
               
            });
        }
    }


    /* 获取安卓的登录token */
    public static getAndroidToken(token,appName): void{
        console.log("--getAndroidToken的值--token:" + token);
        Laya.LocalStorage.setItem("authorization",token);
        let authorization = Laya.LocalStorage.getItem("authorization");
        console.log("从游戏本地取出来的token值：" + authorization);

        console.log("--getAndroidToken的值--appName:" + appName);
        Laya.LocalStorage.setItem("appName",appName);
        let local_appName = Laya.LocalStorage.getItem("appName");
        console.log("从游戏本地取出来的appName值：" + local_appName);
    }

    /* 点击看视频按钮 */
    private clickBtnWatch(): void {


        // 通知Android
		//  var bridge =  (window as any).PlatformClass.createClass("demo.JSBridge");
        //  bridge.call("showAd")
		 
        


        if (Laya.Browser.onTTMiniGame) {
            PlatformAdapter.getInstance().showVideoAd((res) => {
                if (res) {
                    UserModel.getInstance().diamond += 5;
                    this.clickBtnClose();
                }
            });
            return;
        }
        UserModel.getInstance().diamond += 5;
        this.clickBtnClose();
    }
    /* 点击关闭按钮,关闭本页面 */
    private clickBtnClose(): void {
        Laya.Tween.to(this.view.content, { scaleX: 0, scaleY: 0 }, 200, null, Laya.Handler.create(this, function (): void {
            this.view.content.scale(1, 1);
            this.hide();
        }));

    }

}
if (Laya.Browser.window) {
    Laya.Browser.window.UIAddDiamondCtl = UIAddDiamondCtl;
}

