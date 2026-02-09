import { Log } from "./core/log/Log";
import { HttpHelper } from "./core/net/HttpHelper";

export class AppConfig{
    //是否使用远程配置，如果开启则加载php上的配置
    static isLoadRemoteConfig = false;
    //远程配置文件目录
    static remoteConfigPath = "";
    //version.json
    static versionJson = "version.json";
    //日志等级
    static logLevel =  "info";
    //日志忽略
    static logIgnore = "ModelPool,Net:Msg";
    static logAlway = "";

    //游戏资源路径
    static gameResRoot = ""
    //远程资源路径
    static remoteUrl = "";
    //分享
    static shareTitle = "";
    static shareImage = "";
    static shareSuccessTime = 3000;
    static ttRewardedVideoAdID = '';
    static ttBannerAdID = '';
    static ttInterstitialAdID = '';
   
    static baseURLBool = 2;   /* 1 本地，2 测试，3线上。*/
    static baseUrlLocal = "http://192.168.66.189";
    static baseUrlTest = "http://xxltest.xinliansheng.top";
    static baseUrlOnline = "http://ad.xinliansheng.top";

    static async init(){
     
        

        if(!this.isLoadRemoteConfig){
            Log.l("使用本地配置");
        }else{
            let [isOk, data] = await HttpHelper.getAsync(this.remoteConfigPath);
            if(!isOk){
                console.log("加载远程配置失败",data);
            }else{
                let config = JSON.parse(data);
                for(let key in config){
                    AppConfig[key] = config[key]; 
                }
                Log.l("使用远程游戏配置" + data, "AppConfig");
            }
        }
        //声音
        // Laya.SoundManager.autoReleaseSound = false;
        // Laya.SoundManager.useAudioMusic = true;
        
        //日志模块配置
        Log.setLevel(AppConfig.logLevel);
        Log.setIgnoreTag(AppConfig.logIgnore.split(","));
        Log.setAlwayShowTag(AppConfig.logAlway.split(","));

        //微信小游戏远程资源路径
        // if(Laya.Browser.onMiniGame && this.isLoadRemoteConfig){
        //    Laya.URL.basePath = this.remoteUrl;
        //    Laya.MiniAdpter.AutoCacheDownFile = true;
        // }else if(Laya.Browser.onTTMiniGame && this.isLoadRemoteConfig){
        //    Laya.URL.basePath = this.remoteUrl;
        // }
    }
}