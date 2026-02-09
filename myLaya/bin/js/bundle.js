(function () {
	'use strict';

	(function(window){
		var Laya=window.Laya;
		var AtlasInfoManager=Laya.AtlasInfoManager,ClassUtils=Laya.ClassUtils,Handler=Laya.Handler,ResourceVersion=Laya.ResourceVersion;
		var Scene=Laya.Scene,Stat=Laya.Stat,URL=Laya.URL,Utils=Laya.Utils;
		
		/**
		*游戏初始化配置
		*/
		class GameConfig{
			constructor(){}
			static init (){
				var reg=ClassUtils.regClass;
			}
		}

		Laya.GameConfig=GameConfig;
		GameConfig.width=640;
		GameConfig.height=1136;
		GameConfig.scaleMode="fixedwidth";
		GameConfig.screenMode="none";
		GameConfig.alignV="top";
		GameConfig.alignH="left";
		GameConfig.startScene="";
		GameConfig.sceneRoot="";
		GameConfig.debug=false;
		GameConfig.stat=false;
		GameConfig.physicsDebug=false;
		GameConfig.exportSceneToJson=true;
		GameConfig.__init$=function(){
			GameConfig.init();
		};
		
		class Main{
			constructor (){
				if (window["Laya3D"])window["Laya3D"].init(GameConfig.width,GameConfig.height);
				else Laya.init(GameConfig.width,GameConfig.height,Laya["WebGL"]);
				Laya["Physics"] && Laya["Physics"].enable();
				Laya["DebugPanel"] && Laya["DebugPanel"].enable();
				Laya.stage.scaleMode=GameConfig.scaleMode;
				Laya.stage.screenMode=GameConfig.screenMode;
				Laya.stage.alignV=GameConfig.alignV;
				Laya.stage.alignH=GameConfig.alignH;
				URL.exportSceneToJson=GameConfig.exportSceneToJson;
				if (GameConfig.debug || Utils.getQueryString("debug")=="true")Laya.enableDebugPanel();
				if (GameConfig.physicsDebug && Laya["PhysicsDebugDraw"])Laya["PhysicsDebugDraw"].enable();
				if (GameConfig.stat)Stat.show();
				Laya.alertGlobalError(true);
				ResourceVersion.enable("version.json",Handler.create(this,this.onVersionLoaded),ResourceVersion.FILENAME_VERSION);
			}
			onVersionLoaded(){
				AtlasInfoManager.enable("fileconfig.json",Handler.create(this,this.onConfigLoaded));
				}onConfigLoaded(){
				GameConfig.startScene && Scene.open(GameConfig.startScene);
			}
		}

		Laya.Main=Main;
		Laya.__init([GameConfig]);

		/**LayaGameStart**/
		new Main();

		return Laya;
	}(window));

}());
