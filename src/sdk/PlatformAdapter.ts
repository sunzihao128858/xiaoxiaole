import { AppConfig } from "../AppConfig";
import { RequestController } from "../controller/RequestController";
import { Singleton } from "../core/common/Singleton";
import { Log } from "../core/log/Log";
import {UserModel} from "../model/UserModel";
import { LoginView } from "../view/login/LoginView";
import { IPlatformSDK } from "./IPlatformSDK";
import { TTMiniSDK } from "./TTMiniSDK";
import { WXMiniSDK } from "./WXMiniSDK";

export enum EPlatform {
    PC,
    WXMiniGame,
    TTMiniGame
}

export class PlatformAdapter extends Singleton {
    private platform: IPlatformSDK = null;
    private static _currentPlatform: EPlatform = EPlatform.PC;
    private static _liuHaiHeight: number = 0;
    
    constructor() {
        super();
    }

    //初始化
    init(): void {
        if (Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame) {
            // /Log.l("当前平台为微信小游戏", "PlatformAdapter");
            if(Laya.Browser.onTTMiniGame){
                window['wx'] = window['tt'];
                this.platform = new TTMiniSDK();
                PlatformAdapter._currentPlatform = EPlatform.TTMiniGame;
            }else{
                this.platform = new WXMiniSDK();
                PlatformAdapter._currentPlatform = EPlatform.WXMiniGame;
            }
            
            this.platform.init();
            //开放数据域图集透传
            // Laya.loader.load("res/atlas/test.atlas", Laya.Handler.create(this, ()=>{
            //     Laya.MiniAdpter.sendAtlasToOpenDataContext("res/atlas/test.atlas");
            // }));
            var sys: _getSystemInfoSyncReturnValue = wx.getSystemInfoSync();
            PlatformAdapter._liuHaiHeight = Laya.stage.height / sys.windowHeight * sys.statusBarHeight + (PlatformAdapter._currentPlatform==EPlatform.TTMiniGame?40:0);
            Log.l("微信小游戏刘海高度:" + PlatformAdapter._liuHaiHeight, "PlatformAdapter");

            //分享
            let showShareMenuObject: _showShareMenuObject = {
                withShareTicket: false,
                success: null,
                fail: null,
                complete: null
            };
            wx.showShareMenu(showShareMenuObject);
            if(Laya.Browser.onTTMiniGame){
                console.log("抖音分享");
                wx["onShareAppMessage"](function (): Object {
                    var myInviteId: String = "myInviteId=" + UserModel.getInstance().openid;
                    return {
                        templateId: "6e4bppce6h18aaq88m", // 
                        query: "",
                        success: function (): void {}
                    }
                });
            }else{
                wx["onShareAppMessage"](function (): Object {
                    var myInviteId: String = "myInviteId=" + UserModel.getInstance().openid;
                    return {
                        title: AppConfig.shareTitle,
                        query: myInviteId,
                        imageUrl: AppConfig.shareImage,
                        success: function (): void {}
                    }
                });
            }
            
        }
    }

    // //登陆
    // async login() {
    //     if (Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame) {
    //         //LoginView.showLoginView();
    //         let openid = await this.platform.loginAsync();
    //         UserModel.getInstance().initOpenID(openid);
    //         //LoginView.closeLoginView();
    //     }else{
    //         UserModel.getInstance().initOpenID(100);
    //     }
    // }

    async login() {
        if (Laya.Browser.onQGMiniGame || Laya.Browser.onMiniGame
            || Laya.Browser.onTTMiniGame || Laya.Browser.onVVMiniGame
            || Laya.Browser.onHWMiniGame || Laya.Browser.onKGMiniGame) {
            // LoginView.showLoginView();
            // console.log("抖音登录");
            // window["tt"].login({
            //     success(_res) {
            //         console.log("登录成功");
            //         window["tt"].getUserInfo({
            //             // withCredentials: true,
            //             // withRealNameAuthenticationInfo: true,
            //             success(res) {
            //                 console.log(`getUserInfo 调用成功`, res.userInfo);
            //                 UserModel.getInstance().updateNameAndAcatarurl(res.userInfo.nickName,res.userInfo.avatarUrl);
            //             },
            //             fail(res) {
            //                 console.log(`getUserInfo 调用失败`, res.errMsg);
            //             },
            //         });
            //     },
            // });
            this.checkUserInfo((res)=>function() {
                console.log();
            });
        } else {
            // UserModel.getInstance().loginSuccess("oAL2d4mXkx0YzJ8W0pdJvV4RVCJM");
        }
    }

    private async checkUserInfo(callback: Function) {
        let paramO: any = {};
        paramO.withSubscriptions = true;
        paramO.success = (res: any) => {
            //trace("调用微信接口getSetting成功="+res,",userinfo="+res.authSetting['scope.userInfo']);
            if (res.authSetting['scope.userInfo']) {
                this.getUserInfo(callback);
            } else {
                this.createLoginButtom(callback);
            }
        }
        wx.getSetting(paramO);
    }

    private async getUserInfo(callback: Function) {
        let param1: any = {};
        param1.success = (res: _getUserInfoSuccessObject) => {
            // var headimg:String = res.userInfo.avatarUrl;
            // var nickname:String = res.userInfo.nickName;
            Log.l("调用微信接口getUserInfog成功,nickname=" + res, "WXMiniSDK");
            callback(res);
        };
        param1.fail = (res: any) => {
            Log.l("调用微信接口getUserInfo失败=" + res, "WXMiniSDK");
            callback(res);
        };
        wx.getUserInfo(param1);
    }

    createLoginButtom(callback: Function): void {
        let sysInfo = wx.getSystemInfoSync();
        let wxVersion: String = sysInfo.SDKVersion;
        //获取微信界面大小
        let wWidth: number = sysInfo.screenWidth;
        let wHeight: number = sysInfo.screenHeight;
        const button = wx["createUserInfoButton"]({
            type: 'text',
            text: '微信登陆',
            style: {
                left: 0,
                top: 0,
                width: wWidth,
                height: wHeight,
                lineHeight: 40,
                backgroundColor: '#00000000',
                color: '#ffffff00',
                textAlign: 'center',
                fontSize: 16,
                borderRadius: 4
            }
        })
        button.onTap((res) => {
            // 此处可以获取到用户信息
            Log.l("授权成功=" + res.nickname, "WXMiniSDK");
            button.destroy();
            callback(res);
        })
    }

    //游戏里登录（抖音需要）
    async loginInGame(){
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as any;
            sdk.login2((openid)=>{
                // UserModel.getInstance().initOpenID(openid);
                this.getUserInfoAsync();
                
            });
        }
    }



    //获取用户信息
    async getUserInfoAsync(){
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let res = await this.platform.getUserInfoAsync();
            let name = "";
            let avatarUrl = "";
            if(res.userInfo){
                name = res.userInfo["nickName"];
                avatarUrl = res.userInfo["avatarUrl"];
                UserModel.getInstance().updateNameAndAcatarurl(name, avatarUrl);
                // RequestController.getInstance().requestUpdateNicknameAndAvatar(name, avatarUrl);
            }
        }
   
    }

    updateInfiniteModeScore(num) {
        if (Laya.Browser.onMiniGame) {
            wx["getOpenDataContext"]().postMessage({
                type: "InfiniteMode",
                value: num
            });
        }
    }

    openOpenDataView() {
        if (Laya.Browser.onMiniGame) {
            wx["getOpenDataContext"]().postMessage({
                type: "Open",
                // openid: UserModel.getInstance().userId
            });
        }
    }

    //分享
    public shareAppMessage(callback:Function){
        if(Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame){
            this.platform.share((isOk)=>{
                if(isOk){
                    callback && callback(true);
                    console.log("分享成功");
                }else{
                    console.log("分享失败");
                    PlatformAdapter.ShowDialog("提示", "分享失败，无法获取奖励!", ()=>{
                        PlatformAdapter.getInstance().shareAppMessage(callback);
                    },
                    ()=>{
                        callback && callback(false);
                        console.log("分享失败3");

                    },"再次分享","残忍拒绝",true);
                }
            });
        }else{
            console.log("分享失败2");
            callback && callback(true);
        }
    }

    public static get currentPlatform():EPlatform{
        return this._currentPlatform;
    }

    //获取刘海高度
    public static getLiuHaiHeight(): number {
        return this._liuHaiHeight;
    }

    //播放震动
    public playVibration(time:number = 1000):void{
        if(Laya.Browser.onMiniGame){
            wx.vibrateLong({success:null, fail:null, complete:null});
        }else if(Laya.Browser.onTTMiniGame){
            wx.vibrateShort({success:null, fail:null, complete:null});
        }else{
            let supportsVibrate = "vibrate" in navigator;//判断设备是否支持该 API
            if(supportsVibrate){
                window.navigator.vibrate(time);
            }
        }
    }

    //显示对话框
    public static ShowDialog(title:string, 
        content:string, 
        confirm:Function, 
        cancel:Function, 
        confirmText:string = "确定", 
        cancelText:string = "取消",
        showCancel:boolean = true):void
    {
        if(Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame){
            var obj:any ={
                title: title,
                content: content,
                confirmText: confirmText,
                cancelText: cancelText,
                showCancel: showCancel,
                success (res) {
                  if (res.confirm) {
                    confirm();
                  } else if (res.cancel) {
                    cancel();
                  }
                }
            };
            wx.showModal(obj);
        }
    }

    //激励视频广告
    public showVideoAd(callback:Function){
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame
            || PlatformAdapter.currentPlatform == EPlatform.WXMiniGame){
            this.platform.showVideoAd(callback);
        }else{
            callback(true);
            console.log("当前平台不支持广告");
        }
    }

    //显示格子广告
    public showGridAd(){
        if( PlatformAdapter.currentPlatform == EPlatform.WXMiniGame){
            let p:WXMiniSDK = this.platform as any;
            p.showGridAD();
        }else{
            console.log("当前平台不支持广告");
        } 
    }

    //隐藏格子广告
    public hideGridAd(){
        if( PlatformAdapter.currentPlatform == EPlatform.WXMiniGame){
            let p:WXMiniSDK = this.platform as any;
            p.hideGridAD();
        }else{
            console.log("当前平台不支持广告");
        } 
    }

    //显示banner广告
    public showBanner(){
        if( PlatformAdapter.currentPlatform == EPlatform.WXMiniGame || PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let p:WXMiniSDK = this.platform as any;
            p.showBannerAD();
        }else{
            console.log("当前平台不支持广告");
        }
    }

    //隐藏banner广告
    public hideBanner(){
        if( PlatformAdapter.currentPlatform == EPlatform.WXMiniGame || PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let p:WXMiniSDK = this.platform as any;
            p.hideBannerAD();
        }else{
            console.log("当前平台不支持广告");
        }
    }

    //显示插屏广告
    public showInterstitial(){
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            this.platform["showInterstitialAd"]();
        }else{
            console.log("当前平台不支持插屏广告");
        }
    }

    //显示浮层样式
    public showGamePortal(){
        if( PlatformAdapter.currentPlatform == EPlatform.WXMiniGame) {
            this.platform["showGamePortal"]();
        }else{
            console.log("当前平台不支持浮层样式广告");
        } 
    }

    //开始录制
    public startRecorder(callback) {
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as TTMiniSDK;
            sdk.startRecorder(callback);
        }else{
            Log.w("该平台不支持录制","PlatformAdapter");
        }
    }

    //停止录制
    public stopRecorder(callback) {
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as TTMiniSDK;
            sdk.stopRecorder(callback);
        }else{
            Log.w("该平台不支持录制","PlatformAdapter");
        }
    }

    //分享录屏
    public shareRecorder(callback){
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as TTMiniSDK;
            sdk.shareRecorder(callback);
        }else{
            Log.w("该平台不支持录制","PlatformAdapter");
        }
    }

    //截屏
    public screenShot(callback){
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as TTMiniSDK;
            sdk.screenShot(callback);
        }else{
            Log.w("该平台不支持截屏","PlatformAdapter");
        }
    }

    //判断用户是否登录了
    public isLogin(){
        let isLogin;
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as TTMiniSDK;
            isLogin = sdk.isLogin();
        }else{
            isLogin = true;
        }
        console.log("获取登录状态",isLogin);
        return isLogin;
    }

    //判断是否已经获取了用户信息
    public isGetUserInfo(){
        let isGetUserInfo;
        if(PlatformAdapter.currentPlatform == EPlatform.TTMiniGame){
            let sdk:TTMiniSDK = this.platform as TTMiniSDK;
            isGetUserInfo = sdk.isGetUserInfo();
        }else{
            isGetUserInfo = true;
        }
        console.log("获取用户信息状态",isGetUserInfo);
        return isGetUserInfo;
    }
}
