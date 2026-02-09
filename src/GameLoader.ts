import { AppConfig } from "./AppConfig";
import { Singleton } from "./core/common/Singleton";
import { ConfigManager } from "./core/config/ConfigManager";
import { Log } from "./core/log/Log";
import { UIMgr } from "./core/ui/UIMgr";

import { LoadingView } from "./view/loading/LoadingView";
import { UIDefine } from "./view/UIDefine";


import { UIMainCtl } from "./view/main/UIMainCtl";
import { UIGameCtl } from "./view/game/UIGameCtl";
import { FontUtil } from "./core/utils/FontUtil";
import { UIGameVictoryCtl } from "./view/game_result/UIGameVictoryCtl";
import { UIAddDiamondCtl } from "./view/add_diamond/UIAddDiamondCtl";
import { UIGameFailCtl } from "./view/game_result/UIGameFailCtl";
import { UIIsRestartGameCtl } from "./view/game_is_restart/UIIsRestartGameCtl";
import { UIRankCtl } from "./view/rank/UIRankCtl";
import { RequestController } from "./controller/RequestController";
import { UIWelfareCtl } from "./view/welfare/UIWelfareCtl";
import { PlatformAdapter } from "./sdk/PlatformAdapter";



export class GameLoader extends Singleton{
    public start(){
		this.onConfigLoaded();
    }

    onConfigLoaded(){
		this.initAppConfig();
	}

	async initAppConfig(){
		await AppConfig.init();
		UIMgr.loadBG("res/ui/comm/bg.jpg");
		this.loadUIJson();
	}

	loadUIJson(){
		Laya.loader.load("res/ui/ui.json", Laya.Handler.create(this, this.onUIJsonLoaded));
	}
	

	async onUIJsonLoaded() {
		Laya.Scene.setUIMap("res/ui/ui.json");
		LoadingView.progress(20);
		PlatformAdapter.getInstance().init();
		Log.l("进入登陆流程", "Main");
		PlatformAdapter.getInstance().login();
		// if(!window["openid"]){
		// 	window["openid"] = 100;
		// }
		let arr:string[] = ["res/particle/star1.png","res/particle/star2.png","res/particle/star3.png","res/particle/star4.png","res/particle/star5.png"];
		arr.push("res/ui/game_result/rect1.png");
		arr.push("res/ui/game_result/rect2.png");
		arr.push("res/ui/game_result/halo.png");
		Laya.loader.load(arr,Laya.Handler.create(this,this.onLoginCallback));
	}

	onLoginCallback(){
		// LoadingView.progress(5);
		Laya.loader.load("res/particle/star.part",null, null, Laya.Loader.JSON);
		//加载配置表
		ConfigManager.loadAllConfigFile(Laya.Handler.create(this, this.onTableLoaded), Laya.Handler.create(this, this.onTableLoadedProgress));
	}

	onTableLoadedProgress(p): void {}

	onTableLoaded(): void {
		Log.l("配置表加载完毕", "Main");
		LoadingView.progress(30);
		//加载模型资源
		// this.loadModel();
		this.preloadingUI();
	}
	
	//预加载UI界面
	preloadingUI(){
		//字体
		// FontUtil.registerBitMapFont("wb", "res/font/wb.fnt");
		// FontUtil.registerBitMapFont("rb", "res/font/rb.fnt");
		FontUtil.registerBitMapFont("yellow", "res/font/yellow.fnt");
		FontUtil.registerBitMapFont("pink", "res/font/pink.fnt");
		UIMgr.registerUI(UIDefine.UIMainCtl, UIMainCtl);
		UIMgr.registerUI(UIDefine.UIGameCtl,UIGameCtl);
		UIMgr.registerUI(UIDefine.UIAddDiamondCtl,UIAddDiamondCtl);
		UIMgr.registerUI(UIDefine.UIGameVictoryCtl,UIGameVictoryCtl);
		UIMgr.registerUI(UIDefine.UIGameFailCtl,UIGameFailCtl);
		UIMgr.registerUI(UIDefine.UIIsRestartGameCtl,UIIsRestartGameCtl);
		UIMgr.registerUI(UIDefine.UIRankCtl,UIRankCtl);
		UIMgr.registerUI(UIDefine.UIWelfareCtl,UIWelfareCtl);
		this.ready();
		// UIMgr.preloadingUI([UIDefine.UIMainCtl], Laya.Handler.create(this, this.ready), Laya.Handler.create(this, this.preloadingUIProcess, null, false));
	}

	preloadingUIProcess(p){
		LoadingView.progress(30 + 70 * p);
	}
    public async ready(){
		// await RequestController.getInstance().requestUploadUserInfo();
		LoadingView.progress(100);
		//PlatformAdapter.getInstance().getUserInfoAsync();
		//UIMgr.show(UIDefine.UIMainCtl);
		UIMgr.show(UIDefine.UIGameCtl);
		

	
    }
  
}