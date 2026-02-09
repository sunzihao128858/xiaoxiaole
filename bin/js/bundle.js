(function () {
    'use strict';

    class ButtonScaleEffect extends Laya.Script {
        constructor() {
            super();
            this.enabledScale = true;
            this.scaleTime = 100;
            this.scaleNum = 0.8;
            this.baseScaleX = 1;
            this.baseScaleY = 1;
        }
        onAwake() {
            this.baseScaleX = this.owner.scaleX;
            this.baseScaleY = this.owner.scaleY;
        }
        onEnable() {
        }
        onDisable() {
        }
        onMouseDown() {
            Laya.Tween.clearAll(this.owner);
            if (this.enabledScale == false) {
                return;
            }
            if (this.tweenScale) {
                Laya.Tween.clear(this.tweenScale);
            }
            this.tweenScale = Laya.Tween.to(this.owner, { scaleX: this.scaleNum * this.baseScaleX, scaleY: this.scaleNum * this.baseScaleY }, this.scaleTime, null, Laya.Handler.create(this, () => {
                this.tweenScale = null;
            }));
        }
        onMouseUp() {
            this.scaleBack();
        }
        onMouseOut() {
            this.scaleBack();
        }
        onMouseOver() {
            this.scaleBack();
        }
        scaleBack() {
            if (this.enabledScale == false) {
                return;
            }
            if (this.tweenScale) {
                Laya.Tween.clear(this.tweenScale);
            }
            this.tweenScale = Laya.Tween.to(this.owner, { scaleX: this.baseScaleX, scaleY: this.baseScaleY }, this.scaleTime / 2, null, Laya.Handler.create(this, () => {
                this.tweenScale = null;
            }));
        }
    }

    class GameConfig {
        constructor() { }
        static init() {
            var reg = Laya.ClassUtils.regClass;
            reg("view/scripts/ButtomScaleEffect.ts", ButtonScaleEffect);
        }
    }
    GameConfig.width = 750;
    GameConfig.height = 1555;
    GameConfig.scaleMode = "fixedwidth";
    GameConfig.screenMode = "vertical";
    GameConfig.alignV = "top";
    GameConfig.alignH = "left";
    GameConfig.startScene = "dialog/AddDiamond.scene";
    GameConfig.sceneRoot = "";
    GameConfig.debug = false;
    GameConfig.stat = false;
    GameConfig.physicsDebug = false;
    GameConfig.exportSceneToJson = true;
    GameConfig.init();

    var LogLevel;
    (function (LogLevel) {
        LogLevel[LogLevel["INFO"] = 1] = "INFO";
        LogLevel[LogLevel["WARN"] = 2] = "WARN";
        LogLevel[LogLevel["ERROR"] = 3] = "ERROR";
        LogLevel[LogLevel["NOT"] = 4] = "NOT";
    })(LogLevel || (LogLevel = {}));
    class Log {
        static l(msg, tag = "") {
            if (this.isIgnoreTag(tag)) {
                return;
            }
            if (this.level > LogLevel.INFO && !this.isAlwayShowTag(tag)) {
                return;
            }
            console.log(`[${Laya.timer.currFrame}][${tag}] ${msg}`);
        }
        static w(msg, tag = "") {
            if (this.isIgnoreTag(tag)) {
                return;
            }
            if (this.level > LogLevel.WARN && !this.isAlwayShowTag(tag)) {
                return;
            }
            console.warn(`[${Laya.timer.currFrame}][${tag}] ${msg}`);
        }
        static e(msg, tag = "") {
            if (this.isIgnoreTag(tag)) {
                return;
            }
            if (this.level > LogLevel.ERROR && !this.isAlwayShowTag(tag)) {
                return;
            }
            console.error(`[${Laya.timer.currFrame}][${tag}] ${msg}`);
        }
        static setLevel(level) {
            let l = null;
            if (typeof level == "string") {
                let levellow = level.toLowerCase();
                if (levellow == "info") {
                    l = LogLevel.INFO;
                }
                else if (levellow == "warn") {
                    l = LogLevel.WARN;
                }
                else if (levellow == "error") {
                    l = LogLevel.ERROR;
                }
                else if (levellow == "not") {
                    l = LogLevel.NOT;
                }
                else {
                    this.e("日志等级" + level + "不存在");
                }
            }
            else {
                l = level;
            }
            this.l("日志等级--" + l.toString(), "Log");
            this.level = l;
        }
        static setIgnoreTag(tag) {
            if (typeof tag == "string") {
                this.ignoreTags.set(tag, true);
            }
            else {
                tag.forEach((t) => this.ignoreTags.set(t, true));
            }
        }
        static isIgnoreTag(tag) {
            return this.ignoreTags.has(tag);
        }
        static setAlwayShowTag(tag) {
            if (typeof tag == "string") {
                this.alwayShowTags.set(tag, true);
            }
            else {
                tag.forEach((t) => this.alwayShowTags.set(t, true));
            }
        }
        static isAlwayShowTag(tag) {
            return this.alwayShowTags.has(tag);
        }
    }
    Log.level = LogLevel.INFO;
    Log.ignoreTags = new Map();
    Log.alwayShowTags = new Map();

    class HttpHelper {
        static async getAsync(url, para = null) {
            return new Promise((resolve, reject) => {
                if (!!para && !url.includes("?")) {
                    let isFirst = true;
                    for (let key in para) {
                        if (isFirst) {
                            url += `?${key}=${para[key]}`;
                            isFirst = false;
                        }
                        else {
                            url += `&${key}=${para[key]}`;
                        }
                    }
                }
                console.log(url);
                let xhr = new Laya.HttpRequest();
                xhr.http.timeout = 10000;
                xhr.send(url, null, "get");
                xhr.once(Laya.Event.COMPLETE, this, (data) => {
                    resolve([true, data]);
                });
                xhr.once(Laya.Event.ERROR, this, (data) => {
                    resolve([false, data]);
                });
            });
        }
        static async postAsync(url, para = null, headers = null) {
            return new Promise((resolve, reject) => {
                let data = "";
                if (!!para && !url.includes("?")) {
                    let isFirst = true;
                    for (let key in para) {
                        if (isFirst) {
                            data += `${key}=${para[key]}`;
                            isFirst = false;
                        }
                        else {
                            data += `&${key}=${para[key]}`;
                        }
                    }
                }
                let xhr = new Laya.HttpRequest();
                xhr.http.timeout = 10000;
                xhr.send(url, data, "post", "json");
                xhr.once(Laya.Event.COMPLETE, this, (data) => {
                    resolve([true, data]);
                });
                xhr.once(Laya.Event.ERROR, this, (data) => {
                    resolve([false, data]);
                });
            });
        }
    }

    class AppConfig {
        static async init() {
            if (!this.isLoadRemoteConfig) {
                Log.l("使用本地配置");
            }
            else {
                let [isOk, data] = await HttpHelper.getAsync(this.remoteConfigPath);
                if (!isOk) {
                    console.log("加载远程配置失败", data);
                }
                else {
                    let config = JSON.parse(data);
                    for (let key in config) {
                        AppConfig[key] = config[key];
                    }
                    Log.l("使用远程游戏配置" + data, "AppConfig");
                }
            }
            Log.setLevel(AppConfig.logLevel);
            Log.setIgnoreTag(AppConfig.logIgnore.split(","));
            Log.setAlwayShowTag(AppConfig.logAlway.split(","));
        }
    }
    AppConfig.isLoadRemoteConfig = false;
    AppConfig.remoteConfigPath = "";
    AppConfig.versionJson = "version.json";
    AppConfig.logLevel = "info";
    AppConfig.logIgnore = "ModelPool,Net:Msg";
    AppConfig.logAlway = "";
    AppConfig.gameResRoot = "";
    AppConfig.remoteUrl = "";
    AppConfig.shareTitle = "";
    AppConfig.shareImage = "";
    AppConfig.shareSuccessTime = 3000;
    AppConfig.ttRewardedVideoAdID = '';
    AppConfig.ttBannerAdID = '';
    AppConfig.ttInterstitialAdID = '';
    AppConfig.baseURLBool = 2;
    AppConfig.baseUrlLocal = "http://192.168.66.189";
    AppConfig.baseUrlTest = "http://xxltest.xinliansheng.top";
    AppConfig.baseUrlOnline = "http://ad.xinliansheng.top";

    class Singleton {
        static getInstance() {
            if (!this.instance) {
                this.instance = new this();
            }
            return this.instance;
        }
    }

    class ConfigManager {
        static loadAllConfigFile(handler, progress = null) {
            this.loadFileList = [];
            if (this.loadFileList.length == 0) {
                handler.run();
            }
            else {
                Laya.loader.load(this.loadFileList, handler, progress, Laya.Loader.JSON, 0, true, "config", true);
            }
        }
        static GetConfig(tType) {
            let configName = new tType().configName();
            if (this.allConfigMap[configName] == null) {
                this.allConfigMap[configName] = {};
                let path = this.getTablePathByName(configName);
                let objJson = Laya.loader.getRes(path);
                let map = new Map();
                if (objJson == null) {
                    Log.e(`获取配置${configName}失败，需要在loadAllConfigFile中加载文件`, "ConfigManager");
                }
                for (const key in objJson) {
                    let obj = new tType();
                    let key1 = obj.parse(objJson[key]);
                    if (map.has(key1)) {
                        Log.w(`配置表[${configName}]Key=${key1}重复`, "ConfigManager");
                    }
                    map.set(key1, obj);
                }
                this.allConfigMap[configName] = map;
            }
            return this.allConfigMap[configName];
        }
        static GetConfigByKey(tType, key) {
            return this.GetConfig(tType).get(key);
        }
        static getTablePathByName(name) {
            return "res/config/" + name.substr(3) + ".json";
        }
        static getConfigFilePath(tType) {
            let configName = new tType().configName();
            return this.getTablePathByName(configName);
        }
    }
    ConfigManager.loadFileList = null;
    ConfigManager.allConfigMap = {};

    class LayerMgr {
        static getLayer(layer) {
            let l = this.layerMap.get(layer);
            if (l) {
                return l;
            }
            l = new Laya.Sprite();
            l.name = "LayerMgr_" + layer;
            Laya.stage.addChild(l);
            l.zOrder = layer;
            this.layerMap.set(layer, l);
            return l;
        }
    }
    LayerMgr.LAYER_BG = 0;
    LayerMgr.LAYER_MAIN = 100;
    LayerMgr.LAYER_DIALOG = 1000;
    LayerMgr.LAYER_TIPS = 2000;
    LayerMgr.layerMap = new Map();

    class UIShowOption {
    }
    class UIMgr {
        static show(uiname, argc, option) {
            let clazz = this._uiClassMap.get(uiname);
            if (clazz == null) {
                Log.l("UI--" + uiname + "未注册", "UIMgr");
                return;
            }
            let name = clazz.name;
            let ctl = this._uiBaseCtlMap.get(name);
            if (!ctl) {
                ctl = new clazz();
                this._uiBaseCtlMap.set(name, ctl);
            }
            Log.l("显示UI " + name, "UIMgr");
            ctl.show(argc);
        }
        static hide(uiname) {
            let clazz = this._uiClassMap.get(uiname);
            if (clazz == null) {
                Log.l("UI--" + uiname + "未注册", "UIMgr");
                return;
            }
            let name = clazz.name;
            let ctl = this._uiBaseCtlMap.get(name);
            if (ctl) {
                Log.l("隐藏UI " + name, "UIMgr");
                ctl.hide();
            }
        }
        static preloadingUI(list, complete = null, process = null) {
            let num = list.length;
            for (let i = 0; i < num; i++) {
                let name = list[i];
                let clazz = this._uiClassMap.get(name);
                if (clazz == null) {
                    Log.l("UI--" + name + "未注册", "UIMgr");
                    num--;
                }
                let ctl = this._uiBaseCtlMap.get(name);
                if (!ctl) {
                    ctl = new clazz();
                    this._uiBaseCtlMap.set(name, ctl);
                    ctl.preloading(() => {
                        num--;
                        if (num == 0) {
                            complete && complete.run();
                        }
                        process && process.runWith((list.length - num) / list.length);
                    });
                }
            }
        }
        static registerUI(key, clazz, isLoad = false) {
            if (this._uiClassMap.has(key)) {
                Log.l("重复注册UI" + key);
            }
            else {
                this._uiClassMap.set(key, clazz);
            }
        }
        static showLoading() { }
        static hideLoading() { }
        static showToast() { }
        static hideToast() { }
        static showMessageBox() { }
        static hideMessageBox() { }
        static loadBG(url) {
            let l_bg = LayerMgr.getLayer(LayerMgr.LAYER_BG);
            let bg = l_bg.getChildByName("bg");
            if (bg == null) {
                bg = new Laya.Image();
                l_bg.addChild(bg);
                bg.name = "bg";
                bg.bottom = 0;
            }
            bg.skin = url;
        }
        static getNextLayerZOrder(l) {
            let z = this._uiLayerZOrderMap.get(l);
            if (z) {
                this._uiLayerZOrderMap.set(l, ++z);
                return z;
            }
            else {
                this._uiLayerZOrderMap.set(l, 1);
                return 1;
            }
        }
    }
    UIMgr._uiClassMap = new Map();
    UIMgr._uiBaseCtlMap = new Map();
    UIMgr._uiLayerZOrderMap = new Map();
    UIMgr._currentWindow = null;
    UIMgr._dialogList = [];

    var View = Laya.View;
    var Dialog = Laya.Dialog;
    var REG = Laya.ClassUtils.regClass;
    var ui;
    (function (ui) {
        var dialog;
        (function (dialog) {
            class AddDiamondUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/AddDiamond");
                }
            }
            dialog.AddDiamondUI = AddDiamondUI;
            REG("ui.dialog.AddDiamondUI", AddDiamondUI);
            class GameUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Game");
                }
            }
            dialog.GameUI = GameUI;
            REG("ui.dialog.GameUI", GameUI);
            class GameFailUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/GameFail");
                }
            }
            dialog.GameFailUI = GameFailUI;
            REG("ui.dialog.GameFailUI", GameFailUI);
            class GameVictoryUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/GameVictory");
                }
            }
            dialog.GameVictoryUI = GameVictoryUI;
            REG("ui.dialog.GameVictoryUI", GameVictoryUI);
            class IsRestartGameUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/IsRestartGame");
                }
            }
            dialog.IsRestartGameUI = IsRestartGameUI;
            REG("ui.dialog.IsRestartGameUI", IsRestartGameUI);
            class LoadingUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Loading");
                }
            }
            dialog.LoadingUI = LoadingUI;
            REG("ui.dialog.LoadingUI", LoadingUI);
            class LoginUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Login");
                }
            }
            dialog.LoginUI = LoginUI;
            REG("ui.dialog.LoginUI", LoginUI);
            class MainUI extends View {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Main");
                }
            }
            dialog.MainUI = MainUI;
            REG("ui.dialog.MainUI", MainUI);
            class RankUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Rank");
                }
            }
            dialog.RankUI = RankUI;
            REG("ui.dialog.RankUI", RankUI);
            class TestUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Test");
                }
            }
            dialog.TestUI = TestUI;
            REG("ui.dialog.TestUI", TestUI);
            class WelfareUI extends Dialog {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("dialog/Welfare");
                }
            }
            dialog.WelfareUI = WelfareUI;
            REG("ui.dialog.WelfareUI", WelfareUI);
        })(dialog = ui.dialog || (ui.dialog = {}));
    })(ui || (ui = {}));
    (function (ui) {
        var view;
        (function (view) {
            class RankItemUI extends View {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("view/RankItem");
                }
            }
            view.RankItemUI = RankItemUI;
            REG("ui.view.RankItemUI", RankItemUI);
            class StarItemUI extends View {
                constructor() { super(); }
                createChildren() {
                    super.createChildren();
                    this.loadScene("view/StarItem");
                }
            }
            view.StarItemUI = StarItemUI;
            REG("ui.view.StarItemUI", StarItemUI);
        })(view = ui.view || (ui.view = {}));
    })(ui || (ui = {}));

    class LoadingView extends ui.dialog.LoadingUI {
        constructor() {
            super();
            this.isOpen = false;
            this.init();
        }
        static progress(p, msg = "") {
            if (this.view == null) {
                this.view = new LoadingView();
                LayerMgr.getLayer(LayerMgr.LAYER_TIPS).addChild(this.view);
            }
            this.view.setProgress(p, msg);
        }
        init() {
            this.resize();
            Laya.stage.on(Laya.Event.RESIZE, this, this.resize);
            Laya.timer.loop(100, this, this.rotateImg);
        }
        rotateImg() {
            this.imgLoading.rotation += 15;
        }
        setProgress(p, msg = "") {
            if (p == 100) {
                this.isOpen = false;
                Laya.Dialog.lock(false);
                LoadingView.view.close();
            }
            else {
                if (this.isOpen == false) {
                    this.isOpen = true;
                    Laya.Dialog.lock(true);
                    LoadingView.view.show(false, false);
                }
                LoadingView.view.txtProcess.text = "资源加载中...";
            }
        }
        closeView() {
            if (this.parent) {
                this.removeSelf();
            }
            Laya.timer.clear(this, this.rotateImg);
        }
        resize() {
            this.height = Laya.stage.height;
            this.width = Laya.stage.width;
            this.imgLoading.y = this.height / 2;
            this.txtProcess.y = this.height / 2 + 100;
        }
    }
    LoadingView.view = null;

    class UIDefine {
    }
    UIDefine.UIMainCtl = "UIMainCtl";
    UIDefine.UIGameCtl = "UIGameCtl";
    UIDefine.UIGameVictoryCtl = "UIGameVictoryCtl";
    UIDefine.UIGameFailCtl = "UIGameFailCtl";
    UIDefine.UIAddDiamondCtl = "UIAddDiamondCtl";
    UIDefine.UIIsRestartGameCtl = "UIIsRestartGameCtl";
    UIDefine.UIRankCtl = "UIRankCtl";
    UIDefine.UIWelfareCtl = "UIWelfareCtl";

    class UIBaseCtl {
        constructor() {
            this._isLoadFinish = false;
        }
        get view() {
            return this._view;
        }
        onLoad() { }
        onShow(argc) { }
        onHide() { }
        onAdapter(w, h) { }
        preloading(callback) {
            this._preloadingCallback = callback;
            this.load(false, null);
        }
        show(argc = null) {
            if (this._isLoadFinish == false) {
                this.load(true, argc);
            }
            else {
                this.view.zOrder = UIMgr.getNextLayerZOrder(LayerMgr.LAYER_DIALOG);
                this.view.visible = true;
                this.onAdapter(Laya.stage.width, Laya.stage.height);
                this.onUIEvent();
                this.onShow(argc);
            }
        }
        hide() {
            this.view.visible = false;
            this.offUIEvent();
            this.onHide();
        }
        load(isShowView = false, argc) {
            let urls = this.uiResList();
            if (urls.length == 0) {
                this.loadComplete(isShowView, argc);
            }
            else {
                Laya.loader.load(this.uiResList(), Laya.Handler.create(this, this.loadComplete, [isShowView, argc]));
            }
        }
        loadComplete(isShowView, argc) {
            let layer = LayerMgr.getLayer(LayerMgr.LAYER_DIALOG);
            let clazz = this.uiView();
            this._view = new clazz();
            layer.addChild(this._view);
            this._isLoadFinish = true;
            this.onLoad();
            this.onSizeChange();
            if (isShowView) {
                this.show(argc);
            }
            else {
                this._view.zOrder = 0;
                this._view.visible = false;
            }
            if (this._preloadingCallback) {
                this._preloadingCallback();
            }
        }
        onUIEvent() {
            Laya.stage.on(Laya.Event.RESIZE, this, this.onSizeChange);
            let list = this.uiEventList();
            for (let i = 0; i < list.length; i++) {
                let item = list[i];
                item[0].on(item[1], this, item[2], item[3]);
            }
        }
        offUIEvent() {
            Laya.stage.off(Laya.Event.RESIZE, this, this.onSizeChange);
            let list = this.uiEventList();
            for (let i = 0; i < list.length; i++) {
                let item = list[i];
                item[0].off(item[1], this, item[2]);
            }
        }
        onSizeChange() {
            let width = Laya.stage.width;
            let height = Laya.stage.height;
            this.view.width = width;
            this.view.height = height;
            this.onAdapter(width, height);
        }
    }

    class AudioManager extends Singleton {
        constructor() {
            super();
            this._isMute = false;
            this._isMuteMusic = false;
            this._isMuteSound = false;
            this._volumeMusic = 1;
            this._volumeSound = 1;
            this.soundUrl = "res/sound/";
            this._bgMusic = "";
            this._isMute = false;
            this._isMuteMusic = false;
            this._isMuteSound = false;
            this._volumeMusic = 1;
            this._volumeSound = 1;
            this._initData();
            this.save();
        }
        _initData() {
            let isMuteMusic = Laya.LocalStorage.getItem(AudioManager.IS_MUTE_MUSIC);
            this._isMuteMusic = isMuteMusic === "true" ? true : false;
            let isMuteSound = Laya.LocalStorage.getItem(AudioManager.IS_MUTE_SOUND);
            this._isMuteSound = isMuteSound === "true" ? true : false;
            let isMute = Laya.LocalStorage.getItem(AudioManager.IS_MUTE);
            this._isMute = isMute === "true" ? true : false;
            let volumeMusic = Laya.LocalStorage.getItem(AudioManager.VOLUME_MUSIC);
            this._volumeMusic = volumeMusic ? parseFloat(volumeMusic) : 1;
            let volumeSound = Laya.LocalStorage.getItem(AudioManager.VOLUME_SOUND);
            this._volumeSound = volumeSound ? parseFloat(volumeSound) : 1;
            Laya.SoundManager.muted = this.isMute;
            Laya.SoundManager.musicMuted = this.isMuteMusic;
            Laya.SoundManager.soundMuted = this.isMuteSound;
            Laya.SoundManager.musicVolume = this.volumeMusic;
            Laya.SoundManager.soundVolume = this.volumeSound;
        }
        destroySound(url) {
            Laya.SoundManager.destroySound(url);
        }
        stopAll() {
            Laya.SoundManager.stopAll();
        }
        stopAllSound() {
            Laya.SoundManager.stopAllSound();
        }
        stopMusic() {
            Laya.SoundManager.stopMusic();
        }
        stopSound(url) {
            Laya.SoundManager.stopSound(url);
        }
        playSound(url, loops = 1, complete, soundClass, startTime) {
            url = this.soundUrl + url + ".mp3";
            if (Laya.Render.isConchApp) {
                url = this.soundUrl + url + ".ogg";
            }
            Laya.SoundManager.playSound(url, loops, complete, soundClass, startTime);
        }
        playMusic(url, loops = 0, complete, soundClass, startTime) {
            url = this.soundUrl + url + ".mp3";
            if (Laya.Render.isConchApp) {
                url = this.soundUrl + url + ".ogg";
            }
            Laya.SoundManager.playMusic(url, loops, complete, startTime);
            this._bgMusic = url;
        }
        get bgMusic() {
            return this._bgMusic;
        }
        get volumeMusic() {
            return this._volumeMusic;
        }
        set volumeMusic(value) {
            this._volumeMusic = value;
            Laya.SoundManager.setMusicVolume(value);
            this.save();
        }
        get volumeSound() {
            return this._volumeSound;
        }
        set volumeSound(value) {
            this._volumeSound = value;
            Laya.SoundManager.setSoundVolume(value);
            this.save();
        }
        get isMuteMusic() {
            return this._isMuteMusic;
        }
        set isMuteMusic(value) {
            this._isMuteMusic = value;
            Laya.SoundManager.musicMuted = value;
            this.save();
        }
        get isMuteSound() {
            return this._isMuteSound;
        }
        set isMuteSound(value) {
            this._isMuteSound = value;
            Laya.SoundManager.soundMuted = value;
            this.save();
        }
        get isMute() {
            return this._isMute;
        }
        set isMute(value) {
            this._isMute = value;
            Laya.SoundManager.muted = value;
            this.save();
        }
        save() {
            Laya.LocalStorage.setItem(AudioManager.IS_MUTE, this.isMute.toString());
            Laya.LocalStorage.setItem(AudioManager.IS_MUTE_MUSIC, this.isMuteMusic.toString());
            Laya.LocalStorage.setItem(AudioManager.IS_MUTE_SOUND, this.isMuteSound.toString());
            Laya.LocalStorage.setItem(AudioManager.VOLUME_MUSIC, this.volumeMusic.toString());
            Laya.LocalStorage.setItem(AudioManager.VOLUME_SOUND, this.volumeSound.toString());
        }
    }
    AudioManager.IS_MUTE = "isMute";
    AudioManager.IS_MUTE_MUSIC = "isMuteMusic";
    AudioManager.IS_MUTE_SOUND = "isMuteSound";
    AudioManager.VOLUME_MUSIC = "volumeMusic";
    AudioManager.VOLUME_SOUND = "volumeSound";

    class GameDispatcher extends Laya.EventDispatcher {
        constructor() {
            super();
        }
        static getInstance() {
            return this._instance;
        }
    }
    GameDispatcher._instance = new GameDispatcher();

    class EventName {
    }
    EventName.CORE_SHOW_GAME = "CORE_SHOW_GAME";
    EventName.UPDATE_LEVEL = "UPDATE_LEVEL";
    EventName.UPDATE_DIAMOND = "UPDATE_DIAMOND";
    EventName.START_ADD_TIMER = "START_ADD_TIMER";
    EventName.CLOSE_GAME_VIEW = "CLOSE_GAME_VIEW";
    EventName.GAME_START = "GAME_START";
    EventName.UPDATE_RANK_LIST = "UPDATE_RANK_LIST";
    EventName.SHUFFLE_STAR_PANEL = "SHUFFLE_STAR_PANEL";
    EventName.USER_INFO_UPDATE = "USER_INFO_UPDATE";

    class ModelBase extends Singleton {
    }

    class Serializable {
        constructor() {
            this.defaultSaveKey = "";
            this.defaultSaveKey = `UserFindDifferent.${this["constructor"].name}`;
        }
        getJson() {
            return JSON.stringify(this);
        }
        setJson(json) {
            if (json == null || json == "")
                return;
            let obj = JSON.parse(json);
            let thisobj = this;
            for (let key in obj) {
                thisobj[key] = obj[key];
            }
        }
        save() {
            localStorage.setItem(this.getSaveKey(), this.getJson());
        }
        load() {
            var str = localStorage.getItem(this.getSaveKey());
            this.setJson(str);
        }
        getSaveKey() {
            return this.defaultSaveKey;
        }
    }

    class UserSerializable extends Serializable {
        constructor() {
            super(...arguments);
            this.level = 1;
            this.diamond = 0;
            this.score = 0;
            this.currentLevelScore = 0;
            this.dataArr = null;
            this.uid = "";
        }
        getSaveKey() {
            return "Happy_Eliminate_Game";
        }
    }

    class UserModel extends ModelBase {
        constructor() {
            super();
            this._nickname = "游客";
            this._avator = "res/ui/common/comm_avatar.jpg";
            this.scoreObj = { 1: 10, 2: 20, 3: 45, 4: 80, 5: 125, 6: 180, 7: 245, 8: 320, 9: 405,
                10: 500, 11: 605, 12: 720, 13: 845
            };
            this.data = new UserSerializable();
            this.data.load();
        }
        initOpenID(openid) {
            this._openid = openid;
        }
        updateNameAndAcatarurl(name, avatarUrl) {
            this._nickname = name;
            this._avator = avatarUrl;
        }
        get openid() {
            return this._openid;
        }
        get nickname() {
            return this._nickname;
        }
        get avator() {
            return this._avator;
        }
        get level() {
            return this.data.level;
        }
        set level(value) {
            this.data.level = value;
            this.data.save();
            GameDispatcher.getInstance().event(EventName.UPDATE_LEVEL);
        }
        get diamond() {
            return this.data.diamond;
        }
        set diamond(value) {
            this.data.diamond = value;
            this.data.save();
            GameDispatcher.getInstance().event(EventName.UPDATE_DIAMOND);
        }
        get score() {
            return this.data.score;
        }
        set score(value) {
            this.data.score = value;
            this.data.save();
        }
        get currentLevelScore() {
            return this.data.currentLevelScore;
        }
        set currentLevelScore(value) {
            this.data.currentLevelScore = value;
            this.data.save();
        }
        addScore(value) {
            if (value <= 13) {
                this.data.currentLevelScore += this.scoreObj[value];
            }
            else {
                this.data.currentLevelScore += 800 + (value - 13) * 100;
            }
            this.data.save();
        }
        getLevelGoalScore(level) {
            if (level == 0) {
                return 0;
            }
            else if (level == 1) {
                return 1000;
            }
            else {
                return (level - 1) * 2500;
            }
        }
        get dataArr() {
            return this.data.dataArr;
        }
        set dataArr(value) {
            this.data.dataArr = value;
            this.data.save();
        }
        get uid() {
            return this.data.uid;
        }
        set uid(value) {
            this.data.uid = value;
            console.log("缓存uid:", value, this.data);
            this.data.save();
        }
        clear() {
            localStorage.clear();
        }
    }

    class RequestController extends Singleton {
        constructor() {
            super();
            this.avatar = "";
            this.uid = "";
            this.nickname = "";
        }
        isNewUser() {
            if (this.uid != UserModel.getInstance().uid) {
                console.log("新用户");
                UserModel.getInstance().clear();
                UserModel.getInstance().uid = this.uid;
                return true;
            }
            else {
                return false;
            }
        }
        async requestUploadUserInfo(error = 0) {
            let url = AppConfig.phpRoot + "api.php";
            let uid = this.uid;
            let nickname = this.nickname;
            let avatar = this.avatar;
            let [isOk, json] = await HttpHelper.postAsync(url, { cmd: 10000, uid: uid, nickname: nickname, avatar: avatar });
            if (isOk) {
            }
            else {
                error++;
                console.log("请求用户信息失败重试" + error);
                if (error < 3)
                    await this.requestUploadUserInfo(error);
            }
        }
        async requestUploadScore(score = 0, level = 1) {
            let url = AppConfig.phpRoot + "api.php";
            let uid = this.uid;
            let [isOk, json] = await HttpHelper.postAsync(url, { cmd: 20002, uid: uid, score: score, lv: level });
            if (isOk) {
                console.log(json);
            }
        }
        async requestRankList() {
            let url = AppConfig.phpRoot + "api.php";
            let uid = this.uid;
            let [isOk, json] = await HttpHelper.postAsync(url, { cmd: 20003, uid: uid });
            if (isOk) {
                let jsonData = json;
                console.log("排行榜", json);
                if (jsonData.code == 0) {
                    let data = jsonData.data;
                    let dataArr = [];
                    for (let i = 0; i < data.length; i++) {
                        let object = { nickname: "", avatar: "", score: "", isSelf: true, id: 1 };
                        object.nickname = data[i].nickname;
                        object.avatar = data[i].avatar;
                        object.score = Number(data[i].score);
                        object.isSelf = data[i].isSelf == "1" ? true : false;
                        object.id = i + 1;
                        dataArr.push(object);
                    }
                    console.log(dataArr);
                    GameDispatcher.getInstance().event(EventName.UPDATE_RANK_LIST, [dataArr]);
                }
            }
        }
    }

    class MessageItem extends Laya.Sprite {
        constructor() {
            super();
        }
        updateUI(wordStr, fontColor, fontSize = 30, fontFamily = "SimHei", isBold = false) {
            this.wordStr = wordStr;
            this.fontColor = fontColor;
            this.fontSize = fontSize;
            this.fontFamily = fontFamily;
            this.isBold = isBold;
            if (this.bgImg == null) {
                this.bgImg = new Laya.Image("res/ui/comm/tipBg.png");
                this.bgImg.sizeGrid = "14,44,19,45";
                this.bgImg.anchorX = 0.5;
                this.bgImg.anchorY = 0.5;
            }
            this.addChild(this.bgImg);
            if (this.txt == null) {
                this.txt = new Laya.Text();
            }
            this.txt.wordWrap = false;
            this.txt.text = this.wordStr;
            this.txt.fontSize = this.fontSize;
            this.txt.color = fontColor;
            this.txt.align = "center";
            if (this.txt.textWidth > 620) {
                this.txt.width = 620;
                this.txt.wordWrap = true;
            }
            this.txt.width = this.txt.textWidth;
            this.bgImg.width = this.txt.textWidth + 80;
            if (this.bgImg.width > 680) {
                this.bgImg.width = 680;
            }
            this.txt.height = this.txt.height;
            this.bgImg.height = this.txt.textHeight + 50;
            this.bgImg.addChild(this.txt);
            this.txt.pos((this.bgImg.width - this.txt.textWidth) / 2, (this.bgImg.height - this.txt.textHeight) / 2);
        }
        remove() {
            this.removeSelf();
            this.reset();
        }
        reset() {
            this.alpha = 1;
        }
    }

    class Message {
        static show(wordStr, fontColor = "#ffffff", time = 2000, fontSize = 30, fontFamily = "SimHei", isBold = false) {
            let messageItem = null;
            if (Message.messageItemArr.length <= 0) {
                messageItem = new MessageItem();
            }
            else {
                messageItem = this.messageItemArr.shift();
            }
            messageItem.updateUI(wordStr, fontColor, fontSize, fontFamily, isBold);
            LayerMgr.getLayer(LayerMgr.LAYER_TIPS).addChild(messageItem);
            messageItem.pos(Laya.stage.width / 2, Laya.stage.height / 2 + 100);
            Laya.Tween.to(messageItem, { y: Laya.stage.height / 2 - 100, alpha: 0.6 }, time, null, new Laya.Handler(this, function () {
                messageItem.remove();
                Message.returnToMessageItemPool(messageItem);
            }));
        }
        static returnToMessageItemPool(item) {
            this.messageItemArr.push(item);
        }
    }
    Message.messageItemArr = [];

    var Browser = Laya.Browser;
    class TTMiniSDK {
        constructor() {
            this.isOnShare = false;
            this.shareCallback = null;
            this.shareStartTime = 0;
            this._isLogin = false;
            this._isGetUserInfo = false;
            this.videoAd = null;
            this.videoAdCallback = null;
            this.interstitialAd = null;
            this.lastInterstitialAdTime = 0;
            this.bannerAd = null;
        }
        async init() {
            wx["onShow"](() => {
                Laya.timer.scale = 1;
            });
            wx["onHide"](() => {
                Laya.timer.scale = 0;
            });
            var sys = window["tt"].getSystemInfoSync();
            if (wx["createRewardedVideoAd"]) {
                this.videoAd = wx["createRewardedVideoAd"]({ adUnitId: AppConfig.ttRewardedVideoAdID });
                console.log("广告实例", this.videoAd);
                this.videoAd.onClose((res) => {
                    this.videoAdCallback(res.isEnded);
                });
                this.videoAd.onError((res) => {
                    console.error("广告加载失败", res);
                    this.videoAdCallback(false);
                });
            }
            this.bannerAd = wx["createBannerAd"]({
                adUnitId: AppConfig.ttBannerAdID,
                style: {
                    width: sys.windowWidth * 0.8,
                    top: sys.windowHeight - (200 / 16) * 9,
                    left: sys.windowWidth * 0.1
                },
            });
            this.bannerAd.onError((res) => { console.error("banner广告错误", res); });
            this.gameRecorderManager = window["tt"].getGameRecorderManager();
            this.gameRecorderManager.onError((err) => {
                console.log(err);
            });
            this.interstitialAd = window["tt"].createInterstitialAd({
                adUnitId: AppConfig.ttInterstitialAdID,
            });
            this.interstitialAd.onError((err) => {
                console.log(err);
            });
            Laya.TTMiniAdapter.nativefiles.push("/sound");
        }
        async loginAsync() {
            return new Promise((resolve, _) => {
                this.login((res) => {
                    resolve(res);
                });
            });
        }
        async getUserInfoAsync() {
            return new Promise((resolve, _) => {
                this.getUserInfo((res) => {
                    resolve(res);
                });
            });
        }
        async shareAsync() {
            return new Promise((resolve, _) => {
                this.share((isOk) => {
                    resolve(isOk);
                });
            });
        }
        share(callback) {
            this.isOnShare = true;
            this.shareCallback = callback;
            this.shareStartTime = Date.now();
            let object = {
                templateId: "6e4bppce6h18aaq88m",
                query: "",
            };
            wx["shareAppMessage"](object);
        }
        postMessage(message) {
            wx["getOpenDataContext"]().postMessage(message);
        }
        login(callback) {
            let obj = {};
            obj.force = false;
            obj.success = (res) => {
                if (res.code) {
                    Log.l('登录成功 Code = ' + res.code, "TTMiniSDK");
                    let url = AppConfig.phpRoot + "api.php?type=10000&code=" + res.code;
                    let xhr = new Laya.HttpRequest();
                    xhr.http.timeout = 10000;
                    xhr.send(url, null, "get");
                    xhr.once(Laya.Event.COMPLETE, this, (openid) => {
                        Log.l('OpenID获取成功:' + openid, "TTMiniSDK");
                        this._isLogin = true;
                        callback(openid);
                    });
                }
                else {
                    Log.l('登录失败:' + res.errMsg, "TTMiniSDK");
                    this._isLogin = false;
                    callback(res.anonymousCode);
                    Message.show('登录失败:' + res.errMsg);
                }
            };
            wx.login(obj);
        }
        login2(callback) {
            let obj = {};
            obj.success = (res) => {
                if (res.code) {
                    Log.l('获取Code成功 Code = ' + res.code, "TTMiniSDK");
                    let url = AppConfig.phpRoot + "api.php?cmd=10000&code=" + res.code;
                    let xhr = new Laya.HttpRequest();
                    xhr.http.timeout = 10000;
                    xhr.send(url, null, "get");
                    xhr.once(Laya.Event.COMPLETE, this, (json) => {
                        let data = JSON.parse(json);
                        if (data.code == 0) {
                            let openid = data.data.openid;
                            Log.l('OpenID获取成功:' + openid, "TTMiniSDK");
                            this._isLogin = true;
                            callback(openid);
                        }
                        else {
                            Log.l('登录失败:' + res.msg, "TTMiniSDK");
                            Message.show('登录失败:' + res.msg);
                            this._isLogin = false;
                            callback(null);
                        }
                    });
                }
                else {
                    Log.l('登录失败:' + res.msg, "TTMiniSDK");
                    this._isLogin = false;
                    Message.show('登录失败:' + res.errMsg);
                    callback(null);
                }
            };
            wx.login(obj);
        }
        async getUserInfo(callback) {
            let param1 = {};
            param1.success = (res) => {
                Log.l("调用微信接口getUserInfo成功,nickname=" + res, "WXMiniSDK");
                this._isGetUserInfo = true;
                callback(res);
            };
            param1.fail = (res) => {
                Log.l("调用微信接口getUserInfo失败=" + res, "WXMiniSDK");
                callback(false);
            };
            wx.getUserInfo(param1);
        }
        showVideoAd(callback) {
            this.videoAdCallback = callback;
            this.videoAd.show().then(() => {
                console.log("广告显示成功");
            }).catch((err) => {
                console.log("广告组件出现问题", err);
                this.videoAd.load().then(() => {
                    console.log("手动加载成功");
                    return this.videoAd.show();
                });
            });
        }
        showBannerAD() {
            if (this.bannerAd) {
                this.bannerAd.show();
            }
        }
        hideBannerAD() {
            if (this.bannerAd) {
                this.bannerAd.hide();
            }
        }
        showInterstitialAd() {
            if (Browser.now() - this.lastInterstitialAdTime < 30000) {
                console.log("插屏广告CD--", Browser.now() - this.lastInterstitialAdTime);
                return;
            }
            this.lastInterstitialAdTime = Browser.now();
            this.interstitialAd && this.interstitialAd.destory && this.interstitialAd.destory();
            this.interstitialAd && this.interstitialAd
                .load()
                .then(() => {
                this.interstitialAd.show();
            })
                .catch((err) => {
                console.log(err);
            });
        }
        startRecorder(callback) {
            this.gameRecorderManager.start({
                duration: 300,
                isMarkOpen: true,
                locLeft: 0,
                locTop: 600,
            });
            this.gameRecorderManager.onStart((res) => {
                console.log("开始录制");
                if (callback) {
                    callback(res);
                }
            });
        }
        stopRecorder(callback) {
            this.gameRecorderManager.onStop((res) => {
                console.log("停止录制" + res.videoPath);
                this.videoPath = res.videoPath;
                if (callback) {
                    callback(res);
                }
            });
            this.gameRecorderManager.stop();
        }
        shareRecorder(callback) {
            window["tt"].shareAppMessage({
                channel: "video",
                title: AppConfig.shareTitle,
                description: "",
                extra: {
                    videoPath: this.videoPath
                },
                success: function () {
                    console.log("录屏分享成功------------------------");
                    if (callback)
                        callback(true);
                },
                fail: function () {
                    console.log("录屏分享  失败------------------------");
                    if (callback)
                        callback(false);
                }
            });
        }
        screenShot(callback) {
            window["canvas"].toTempFilePath({ quality: 0.7,
                fileType: "png",
                destWidth: Laya.stage.width * 0.5,
                destHeight: Laya.stage.height * 0.5,
                success: function (t) {
                    if (callback) {
                        callback(t.tempFilePath);
                    }
                },
                complete: function (_) {
                }
            });
        }
        isLogin() {
            return this._isLogin;
        }
        isGetUserInfo() {
            return this._isGetUserInfo;
        }
    }

    class WXMiniSDK {
        constructor() {
            this.isOnShare = false;
            this.shareCallback = null;
            this.shareStartTime = 0;
            this.videoAd = null;
            this.videoAdCallback = null;
            this.bannerAd = null;
            this.gridAd = null;
            this.gamePortal = null;
            this.gameIconID = null;
            this.gameBanner = null;
        }
        async init() {
            wx["onShow"](() => {
                if (this.isOnShare) {
                    this.isOnShare = false;
                    this.shareCallback && this.shareCallback(Date.now() - this.shareStartTime > AppConfig.shareSuccessTime);
                }
                GameDispatcher.getInstance().event(EventName.CORE_SHOW_GAME);
                Laya.timer.scale = 1;
            });
            wx["onHide"](() => {
                Laya.timer.scale = 0;
            });
            var sys = wx.getSystemInfoSync();
        }
        showGridAD() {
            this.gridAd.hide();
            this.gridAd.show().catch((err) => {
                console.error(err);
            });
        }
        hideGridAD() {
            this.gridAd.hide();
        }
        showBannerAD() {
            if (this.bannerAd) {
                this.bannerAd.show().catch((err) => {
                    console.error(err);
                });
            }
        }
        hideBannerAD() {
            if (this.bannerAd) {
                this.bannerAd.hide().catch((err) => {
                    console.error(err);
                });
            }
        }
        showGameIcon() {
            if (this.gameIconID) {
                this.gameIconID.load().then(() => {
                    this.gameIconID.show();
                }).catch((err) => {
                    console.error(err);
                });
            }
        }
        hideGameIcon() {
            if (this.gameIconID) {
                this.gameIconID.hide();
            }
        }
        showGamePortal() {
            if (this.gamePortal) {
                this.gamePortal.load().then(() => {
                    this.gamePortal.show();
                }).catch((err) => {
                    console.error(err);
                });
            }
        }
        async loginAsync() {
            return new Promise((resolve, reject) => {
                this.login((res) => {
                    resolve(res);
                });
            });
        }
        async getUserInfoAsync() {
            return new Promise((resolve, reject) => {
                this.checkUserInfo((res) => {
                    resolve(res);
                });
            });
        }
        async shareAsync() {
            return new Promise((resolve, reject) => {
                this.share((isOk) => {
                    resolve(isOk);
                });
            });
        }
        share(callback) {
            this.isOnShare = true;
            this.shareCallback = callback;
            this.shareStartTime = Date.now();
            var object = {
                title: AppConfig.shareTitle,
                imageUrl: AppConfig.shareImage,
            };
            wx["shareAppMessage"](object);
        }
        postMessage(message) {
            wx["getOpenDataContext"]().postMessage(message);
        }
        login(callback) {
            let obj = {};
            obj.success = (res) => {
                if (res.code) {
                    Log.l('登录成功-Code = ' + res.code, "WXMiniSDK");
                    let url = AppConfig.phpRoot + "updateInfo.php?type=10001&code=" + res.code;
                    let xhr = new Laya.HttpRequest();
                    xhr.http.timeout = 10000;
                    xhr.send(url, null, "get");
                    xhr.once(Laya.Event.COMPLETE, this, (json) => {
                        let data = JSON.parse(json);
                        if (data.msg == "ok") {
                            Log.l('OpenID获取成功:' + data.openid, "WXMiniSDK");
                            callback(data.openid);
                        }
                        else {
                            Log.l('登录接口请求失败:' + data.msg, "WXMiniSDK");
                            let obj = {};
                            obj.title = "登录接口请求失败";
                            obj.content = data.msg,
                                obj.showCancel = false;
                            obj.success = () => { this.login(callback); };
                            wx.showModal(obj);
                        }
                    });
                }
                else {
                    Log.l('登录失败:' + res.errMsg, "WXMiniSDK");
                    let obj = {};
                    obj.title = "登录失败";
                    obj.content = res.errMsg,
                        obj.showCancel = false;
                    obj.success = () => { this.login(callback); };
                    wx.showModal(obj);
                }
            };
            wx.login(obj);
        }
        async checkUserInfo(callback) {
            let paramO = {};
            paramO.withSubscriptions = true;
            paramO.success = (res) => {
                if (res.authSetting['scope.userInfo']) {
                    this.getUserInfo(callback);
                }
                else {
                    this.createLoginButtom(callback);
                }
            };
            wx.getSetting(paramO);
        }
        async getUserInfo(callback) {
            let param1 = {};
            param1.success = (res) => {
                Log.l("调用微信接口getUserInfog成功,nickname=" + res, "WXMiniSDK");
                callback(res);
            };
            param1.fail = (res) => {
                Log.l("调用微信接口getUserInfo失败=" + res, "WXMiniSDK");
                callback(res);
            };
            wx.getUserInfo(param1);
        }
        createLoginButtom(callback) {
            let sysInfo = wx.getSystemInfoSync();
            let wxVersion = sysInfo.SDKVersion;
            let wWidth = sysInfo.screenWidth;
            let wHeight = sysInfo.screenHeight;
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
            });
            button.onTap((res) => {
                Log.l("授权成功=" + res.nickname, "WXMiniSDK");
                button.destroy();
                callback(res);
            });
        }
        showVideoAd(callback) {
            this.videoAdCallback = callback;
            this.videoAd.show().then(() => {
                console.log("广告显示成功");
            }).catch((err) => {
                console.log("广告组件出现问题", err);
                this.videoAd.load().then(() => {
                    console.log("手动加载成功");
                    return this.videoAd.show();
                });
            });
        }
    }

    var EPlatform;
    (function (EPlatform) {
        EPlatform[EPlatform["PC"] = 0] = "PC";
        EPlatform[EPlatform["WXMiniGame"] = 1] = "WXMiniGame";
        EPlatform[EPlatform["TTMiniGame"] = 2] = "TTMiniGame";
    })(EPlatform || (EPlatform = {}));
    class PlatformAdapter extends Singleton {
        constructor() {
            super();
            this.platform = null;
        }
        init() {
            if (Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame) {
                if (Laya.Browser.onTTMiniGame) {
                    window['wx'] = window['tt'];
                    this.platform = new TTMiniSDK();
                    PlatformAdapter._currentPlatform = EPlatform.TTMiniGame;
                }
                else {
                    this.platform = new WXMiniSDK();
                    PlatformAdapter._currentPlatform = EPlatform.WXMiniGame;
                }
                this.platform.init();
                var sys = wx.getSystemInfoSync();
                PlatformAdapter._liuHaiHeight = Laya.stage.height / sys.windowHeight * sys.statusBarHeight + (PlatformAdapter._currentPlatform == EPlatform.TTMiniGame ? 40 : 0);
                Log.l("微信小游戏刘海高度:" + PlatformAdapter._liuHaiHeight, "PlatformAdapter");
                let showShareMenuObject = {
                    withShareTicket: false,
                    success: null,
                    fail: null,
                    complete: null
                };
                wx.showShareMenu(showShareMenuObject);
                if (Laya.Browser.onTTMiniGame) {
                    console.log("抖音分享");
                    wx["onShareAppMessage"](function () {
                        var myInviteId = "myInviteId=" + UserModel.getInstance().openid;
                        return {
                            templateId: "6e4bppce6h18aaq88m",
                            query: "",
                            success: function () { }
                        };
                    });
                }
                else {
                    wx["onShareAppMessage"](function () {
                        var myInviteId = "myInviteId=" + UserModel.getInstance().openid;
                        return {
                            title: AppConfig.shareTitle,
                            query: myInviteId,
                            imageUrl: AppConfig.shareImage,
                            success: function () { }
                        };
                    });
                }
            }
        }
        async login() {
            if (Laya.Browser.onQGMiniGame || Laya.Browser.onMiniGame
                || Laya.Browser.onTTMiniGame || Laya.Browser.onVVMiniGame
                || Laya.Browser.onHWMiniGame || Laya.Browser.onKGMiniGame) {
                this.checkUserInfo((res) => function () {
                    console.log();
                });
            }
            else {
            }
        }
        async checkUserInfo(callback) {
            let paramO = {};
            paramO.withSubscriptions = true;
            paramO.success = (res) => {
                if (res.authSetting['scope.userInfo']) {
                    this.getUserInfo(callback);
                }
                else {
                    this.createLoginButtom(callback);
                }
            };
            wx.getSetting(paramO);
        }
        async getUserInfo(callback) {
            let param1 = {};
            param1.success = (res) => {
                Log.l("调用微信接口getUserInfog成功,nickname=" + res, "WXMiniSDK");
                callback(res);
            };
            param1.fail = (res) => {
                Log.l("调用微信接口getUserInfo失败=" + res, "WXMiniSDK");
                callback(res);
            };
            wx.getUserInfo(param1);
        }
        createLoginButtom(callback) {
            let sysInfo = wx.getSystemInfoSync();
            let wxVersion = sysInfo.SDKVersion;
            let wWidth = sysInfo.screenWidth;
            let wHeight = sysInfo.screenHeight;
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
            });
            button.onTap((res) => {
                Log.l("授权成功=" + res.nickname, "WXMiniSDK");
                button.destroy();
                callback(res);
            });
        }
        async loginInGame() {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                sdk.login2((openid) => {
                    this.getUserInfoAsync();
                });
            }
        }
        async getUserInfoAsync() {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let res = await this.platform.getUserInfoAsync();
                let name = "";
                let avatarUrl = "";
                if (res.userInfo) {
                    name = res.userInfo["nickName"];
                    avatarUrl = res.userInfo["avatarUrl"];
                    UserModel.getInstance().updateNameAndAcatarurl(name, avatarUrl);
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
                });
            }
        }
        shareAppMessage(callback) {
            if (Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame) {
                this.platform.share((isOk) => {
                    if (isOk) {
                        callback && callback(true);
                        console.log("分享成功");
                    }
                    else {
                        console.log("分享失败");
                        PlatformAdapter.ShowDialog("提示", "分享失败，无法获取奖励!", () => {
                            PlatformAdapter.getInstance().shareAppMessage(callback);
                        }, () => {
                            callback && callback(false);
                            console.log("分享失败3");
                        }, "再次分享", "残忍拒绝", true);
                    }
                });
            }
            else {
                console.log("分享失败2");
                callback && callback(true);
            }
        }
        static get currentPlatform() {
            return this._currentPlatform;
        }
        static getLiuHaiHeight() {
            return this._liuHaiHeight;
        }
        playVibration(time = 1000) {
            if (Laya.Browser.onMiniGame) {
                wx.vibrateLong({ success: null, fail: null, complete: null });
            }
            else if (Laya.Browser.onTTMiniGame) {
                wx.vibrateShort({ success: null, fail: null, complete: null });
            }
            else {
                let supportsVibrate = "vibrate" in navigator;
                if (supportsVibrate) {
                    window.navigator.vibrate(time);
                }
            }
        }
        static ShowDialog(title, content, confirm, cancel, confirmText = "确定", cancelText = "取消", showCancel = true) {
            if (Laya.Browser.onMiniGame || Laya.Browser.onTTMiniGame) {
                var obj = {
                    title: title,
                    content: content,
                    confirmText: confirmText,
                    cancelText: cancelText,
                    showCancel: showCancel,
                    success(res) {
                        if (res.confirm) {
                            confirm();
                        }
                        else if (res.cancel) {
                            cancel();
                        }
                    }
                };
                wx.showModal(obj);
            }
        }
        showVideoAd(callback) {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame
                || PlatformAdapter.currentPlatform == EPlatform.WXMiniGame) {
                this.platform.showVideoAd(callback);
            }
            else {
                callback(true);
                console.log("当前平台不支持广告");
            }
        }
        showGridAd() {
            if (PlatformAdapter.currentPlatform == EPlatform.WXMiniGame) {
                let p = this.platform;
                p.showGridAD();
            }
            else {
                console.log("当前平台不支持广告");
            }
        }
        hideGridAd() {
            if (PlatformAdapter.currentPlatform == EPlatform.WXMiniGame) {
                let p = this.platform;
                p.hideGridAD();
            }
            else {
                console.log("当前平台不支持广告");
            }
        }
        showBanner() {
            if (PlatformAdapter.currentPlatform == EPlatform.WXMiniGame || PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let p = this.platform;
                p.showBannerAD();
            }
            else {
                console.log("当前平台不支持广告");
            }
        }
        hideBanner() {
            if (PlatformAdapter.currentPlatform == EPlatform.WXMiniGame || PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let p = this.platform;
                p.hideBannerAD();
            }
            else {
                console.log("当前平台不支持广告");
            }
        }
        showInterstitial() {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                this.platform["showInterstitialAd"]();
            }
            else {
                console.log("当前平台不支持插屏广告");
            }
        }
        showGamePortal() {
            if (PlatformAdapter.currentPlatform == EPlatform.WXMiniGame) {
                this.platform["showGamePortal"]();
            }
            else {
                console.log("当前平台不支持浮层样式广告");
            }
        }
        startRecorder(callback) {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                sdk.startRecorder(callback);
            }
            else {
                Log.w("该平台不支持录制", "PlatformAdapter");
            }
        }
        stopRecorder(callback) {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                sdk.stopRecorder(callback);
            }
            else {
                Log.w("该平台不支持录制", "PlatformAdapter");
            }
        }
        shareRecorder(callback) {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                sdk.shareRecorder(callback);
            }
            else {
                Log.w("该平台不支持录制", "PlatformAdapter");
            }
        }
        screenShot(callback) {
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                sdk.screenShot(callback);
            }
            else {
                Log.w("该平台不支持截屏", "PlatformAdapter");
            }
        }
        isLogin() {
            let isLogin;
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                isLogin = sdk.isLogin();
            }
            else {
                isLogin = true;
            }
            console.log("获取登录状态", isLogin);
            return isLogin;
        }
        isGetUserInfo() {
            let isGetUserInfo;
            if (PlatformAdapter.currentPlatform == EPlatform.TTMiniGame) {
                let sdk = this.platform;
                isGetUserInfo = sdk.isGetUserInfo();
            }
            else {
                isGetUserInfo = true;
            }
            console.log("获取用户信息状态", isGetUserInfo);
            return isGetUserInfo;
        }
    }
    PlatformAdapter._currentPlatform = EPlatform.PC;
    PlatformAdapter._liuHaiHeight = 0;

    class UIMainCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnStart, Laya.Event.CLICK, this.clickBtnStart, null],
                [this.view.btnRank, Laya.Event.CLICK, this.clickBtnRank, null],
                [this.view.btnWelfare, Laya.Event.CLICK, this.clickBtnWelfare, null],
                [this.view.btnAdd, Laya.Event.CLICK, this.clickBtnAdd, null],
                [this.view.btnSound, Laya.Event.CLICK, this.clickBtnSound, null],
                [this.view.btnRank, Laya.Event.CLICK, this.clickBtnRank, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/main.atlas"
            ];
        }
        uiView() {
            return ui.dialog.MainUI;
        }
        onAdapter(w, h) {
            let ratio = h / w;
            let scaleRatio = 1;
            if (ratio <= 1.93) {
                scaleRatio = 1 - (1.93 - ratio) * 0.8;
                this.view.imgBottom.bottom = -(1.93 - ratio) * 100 * 2;
            }
            else {
                this.view.imgBottom.bottom = 0;
                scaleRatio = 1;
            }
            this.view.imgTitle.scale(scaleRatio, scaleRatio);
            console.log(ratio);
        }
        onLoad() {
            AudioManager.getInstance().playMusic("bgm");
        }
        onShow() {
            this.updateSoundUI();
            PlatformAdapter.getInstance().showInterstitial();
        }
        updateDiamondUI() {
            console.error("--UIMainCtl--updateDiamondUI--");
        }
        clickBtnStart() {
            if (RequestController.getInstance().isNewUser()) {
                UIMgr.show(UIDefine.UIGameCtl, false);
            }
            else {
                UIMgr.show(UIDefine.UIIsRestartGameCtl);
            }
        }
        clickBtnRank() {
            UIMgr.show(UIDefine.UIWelfareCtl);
        }
        clickBtnWelfare() {
            UIMgr.show(UIDefine.UIWelfareCtl);
        }
        clickBtnAdd() {
            UIMgr.show(UIDefine.UIAddDiamondCtl);
        }
        clickBtnSound() {
            AudioManager.getInstance().isMute = !AudioManager.getInstance().isMute;
            this.updateSoundUI();
        }
        updateSoundUI() {
            if (AudioManager.getInstance().isMute) {
                this.view.btnSound.skin = "res/ui/main/btn_sound2.png";
            }
            else {
                this.view.btnSound.skin = "res/ui/main/btn_sound1.png";
            }
        }
    }

    class MathUtil {
        static radianToDegree(radian) {
            return radian / Math.PI * 180;
        }
        static degreeToRadian(degree) {
            return degree * Math.PI / 180;
        }
        static abs(f) {
            return Math.abs(f);
        }
        static clamp(value, min, max) {
            if (value < min) {
                value = min;
            }
            else if (value > max) {
                value = max;
            }
            return value;
        }
        static clamp01(value) {
            if (value < 0) {
                return 0;
            }
            if (value > 1) {
                return 1;
            }
            return value;
        }
        static deltaAngle(current, target) {
            let num = MathUtil.repeat(target - current, 360);
            if (num > 180) {
                num -= 360;
            }
            return num;
        }
        static floor(f) {
            return Math.floor(f);
        }
        static lerp(a, b, t) {
            return a + (b - a) * MathUtil.clamp01(t);
        }
        static lerpAngle(a, b, t) {
            let num = MathUtil.repeat(b - a, 360);
            if (num > 180) {
                num -= 360;
            }
            return a + num * MathUtil.clamp01(t);
        }
        static max(a, b) {
            return (a <= b) ? b : a;
        }
        static moveTowards(current, target, maxDelta) {
            if (MathUtil.abs(target - current) <= maxDelta) {
                return target;
            }
            return current + MathUtil.sign(target - current) * maxDelta;
        }
        static moveTowardsAngle(current, target, maxDelta) {
            target = current + MathUtil.deltaAngle(current, target);
            return MathUtil.moveTowards(current, target, maxDelta);
        }
        static pingPong(t, length) {
            t = MathUtil.repeat(t, length * 2);
            return length - MathUtil.abs(t - length);
        }
        static repeat(t, length) {
            return t - MathUtil.floor(t / length) * length;
        }
        static sign(f) {
            return (f < 0) ? -1 : 1;
        }
        static smoothDamp(current, target, currentVelocity, smoothTime, maxSpeed = Number.MAX_VALUE, deltaTime = Laya.timer.delta) {
            smoothTime = MathUtil.max(0.0001, smoothTime);
            let num = 2 / smoothTime;
            let num2 = num * deltaTime;
            let num3 = 1 / (1 + num2 + 0.48 * num2 * num2 + 0.235 * num2 * num2 * num2);
            let num4 = current - target;
            let num5 = target;
            let num6 = maxSpeed * smoothTime;
            num4 = MathUtil.clamp(num4, -num6, num6);
            target = current - num4;
            let num7 = (currentVelocity + num * num4) * deltaTime;
            currentVelocity = (currentVelocity - num * num7) * num3;
            let num8 = target + (num4 + num7) * num3;
            if (num5 - current > 0 == num8 > num5) {
                num8 = num5;
                currentVelocity = (num8 - num5) / deltaTime;
            }
            return [num8, currentVelocity];
        }
        static smoothDampAngle(current, target, currentVelocity, smoothTime, maxSpeed = Number.MAX_VALUE, deltaTime = Laya.timer.delta) {
            target = current + MathUtil.deltaAngle(current, target);
            return MathUtil.smoothDamp(current, target, currentVelocity, smoothTime, maxSpeed, deltaTime);
        }
    }

    class TweenUtil {
        static async toAsync(target, props, duration, ease = null, delay = 0, coverBefore = false, autoRecover = true) {
            return new Promise((resolve, reject) => {
                Laya.Tween.to(target, props, duration, ease, Laya.Handler.create(this, function () {
                    resolve();
                }), delay, coverBefore, autoRecover);
            });
        }
        static async fromAsync(target, props, duration, ease = null, delay = 0, coverBefore = false, autoRecover = true) {
            return new Promise((resolve, reject) => {
                Laya.Tween.from(target, props, duration, ease, Laya.Handler.create(this, function () {
                    resolve();
                }), delay, coverBefore, autoRecover);
            });
        }
        static async delay(target, time) {
            return new Promise((resolve, reject) => {
                Laya.timer.once(time, target, () => resolve());
            });
        }
        static easeJump(start, end, current, t) {
        }
    }

    class RandomUtil {
        static randomInt(min, max) {
            return Math.floor(Math.random() * (max - min) + min);
        }
        static randomFloat(min, max) {
            return Math.random() * (max - min) + min;
        }
        static randomSplitArray(arr, count, isAffectOriginalArr = false) {
            if (arr.length < count) {
                return null;
            }
            if (!isAffectOriginalArr) {
                arr = arr.concat([]);
            }
            let arrData = [];
            for (let i = 0; i < count; i++) {
                let value = arr.splice(Math.floor(Math.random() * arr.length), 1)[0];
                arrData.push(value);
            }
            return arrData;
        }
        static randomShuffle(arr, isAffectOriginalArr = true) {
            let i = arr.length;
            if (isAffectOriginalArr == false) {
                arr = arr.concat([]);
            }
            while (i) {
                let j = Math.floor(Math.random() * i--);
                [arr[j], arr[i]] = [arr[i], arr[j]];
            }
            return arr;
        }
    }

    class EliminateAlgorithm extends Singleton {
        constructor() {
            super(...arguments);
            this.currentId = 1;
            this.openList = [];
            this.closeList = [];
            this.eableEliminatePointList = [];
        }
        createPoint(x, y) {
            let point;
            point = new Laya.Point();
            point.setTo(x, y);
            return point;
        }
        clearOpenList() {
            for (let i = 0; i < this.openList.length; i++) {
                this.openList[i].recover();
            }
            this.openList = [];
        }
        clearCloseList() {
            for (let i = 0; i < this.closeList.length; i++) {
                this.closeList[i].recover();
            }
            this.closeList = [];
        }
        getDataArr() {
            return this.dataArr;
        }
        setDataArr(arr) {
            this.dataArr = arr;
        }
        getCloseList() {
            return this.closeList;
        }
        generateDataArr() {
            this.dataArr = [];
            for (let i = 0; i <= 9; i++) {
                let arr = [];
                for (let j = 0; j <= 9; j++) {
                    arr.push(RandomUtil.randomInt(1, 6));
                }
                this.dataArr.push(arr);
            }
        }
        clickEliminate(x, y) {
            let isSuccess = this.isEableEliminate(x, y);
            if (isSuccess) {
                for (let i = 0; i < this.closeList.length; i++) {
                    let x = this.closeList[i].x;
                    let y = this.closeList[i].y;
                    this.dataArr[x][y] = 0;
                }
                UserModel.getInstance().dataArr = this.dataArr;
            }
            return isSuccess;
        }
        isEableEliminate(x, y) {
            this.clearCloseList();
            this.clearOpenList();
            this.currentId = this.dataArr[x][y];
            if (this.currentId <= 0) {
                return false;
            }
            this.openList.push(this.createPoint(x, y));
            let isEablePush = false;
            for (let i = 0; i < this.openList.length; i++) {
                x = this.openList[i].x;
                y = this.openList[i].y - 1;
                isEablePush = this.isEablePushOpenList(x, y);
                if (isEablePush) {
                    this.openList.push(this.createPoint(x, y));
                }
                x = this.openList[i].x;
                y = this.openList[i].y + 1;
                isEablePush = this.isEablePushOpenList(x, y);
                if (isEablePush) {
                    this.openList.push(this.createPoint(x, y));
                }
                x = this.openList[i].x - 1;
                y = this.openList[i].y;
                isEablePush = this.isEablePushOpenList(x, y);
                if (isEablePush) {
                    this.openList.push(this.createPoint(x, y));
                }
                x = this.openList[i].x + 1;
                y = this.openList[i].y;
                isEablePush = this.isEablePushOpenList(x, y);
                if (isEablePush) {
                    this.openList.push(this.createPoint(x, y));
                }
                this.closeList.push(this.openList.shift());
                i--;
            }
            if (this.closeList.length >= 2) {
                return true;
            }
            else {
                return false;
            }
        }
        isEablePushOpenList(x, y) {
            if (0 <= x && x <= 9) {
                if (0 <= y && y <= 9) {
                    if (this.dataArr[x][y] == this.currentId) {
                        for (let j = 0; j < this.openList.length; j++) {
                            if (this.openList[j].x == x && this.openList[j].y == y) {
                                return false;
                            }
                        }
                        for (let i = 0; i < this.closeList.length; i++) {
                            if (x == this.closeList[i].x && y == this.closeList[i].y) {
                                return false;
                            }
                        }
                        return true;
                    }
                }
            }
            return false;
        }
        shuffle() {
            let arr = [];
            for (let i = 0; i <= 9; i++) {
                for (let j = 0; j <= 9; j++) {
                    let id = this.dataArr[i][j];
                    if (id > 0) {
                        this.dataArr[i][j] = 0;
                        arr.push(id);
                    }
                }
            }
            arr = RandomUtil.randomShuffle(arr);
            for (let j = 0; j <= 9; j++) {
                if (arr.length > 0) {
                    this.dataArr[9][j] = arr.pop();
                }
                else {
                    return;
                }
            }
            let randomArr = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
            while (arr.length > 0) {
                let randomJ = randomArr[RandomUtil.randomInt(0, randomArr.length)];
                let i = 9;
                while (i >= 0 && this.dataArr[i][randomJ] > 0) {
                    i--;
                }
                this.dataArr[i][randomJ] = arr.pop();
                if (i == 0) {
                    for (let k = 0; k <= randomArr.length; k++) {
                        if (randomArr[k] == randomJ) {
                            randomArr.splice(k, 1);
                        }
                    }
                }
            }
            UserModel.getInstance().dataArr = this.dataArr;
        }
        eliminateOneStar(i, j) {
            let id = this.dataArr[i][j];
            if (id <= 0) {
                return false;
            }
            else {
                this.dataArr[i][j] = 0;
                UserModel.getInstance().dataArr = this.dataArr;
                return true;
            }
        }
        replaceOneStar(i, j, value) {
            let id = this.dataArr[i][j];
            if (id <= 0) {
                return false;
            }
            else {
                this.dataArr[i][j] = value;
                UserModel.getInstance().dataArr = this.dataArr;
                return true;
            }
        }
        restElimiatePointList() {
            for (let i = 0; i < this.eableEliminatePointList.length; i++) {
                for (let j = 0; j < this.eableEliminatePointList[i].length; j++) {
                    this.eableEliminatePointList[i][j].recover();
                }
            }
            this.eableEliminatePointList = [];
            for (let i = 0; i <= 9; i++) {
                for (let j = 0; j <= 9; j++) {
                    let isExist = false;
                    isExist = this.isExistEliminateList(i, j);
                    if (isExist) {
                        continue;
                    }
                    let pointList = [];
                    if (this.isEableEliminate(i, j)) {
                        for (let k = 0; k < this.closeList.length; k++) {
                            let point = new Laya.Point();
                            point.setTo(this.closeList[k].x, this.closeList[k].y);
                            pointList.push(point);
                        }
                        this.eableEliminatePointList.push(pointList);
                    }
                }
            }
            if (this.eableEliminatePointList.length > 0) {
                console.log("还能消除");
            }
            else {
                console.log("不能消除了");
            }
            return this.eableEliminatePointList;
        }
        isExistEliminateList(x, y) {
            for (let i = 0; i < this.eableEliminatePointList.length; i++) {
                for (let j = 0; j < this.eableEliminatePointList[i].length; j++) {
                    let point = this.eableEliminatePointList[i][j];
                    if (point.x == x && point.y == y) {
                        return true;
                    }
                }
            }
            return false;
        }
    }

    class FxStar extends Laya.Sprite {
        constructor(id = 1) {
            super();
            this._list = [];
            this._num = 6;
            for (let i = 0; i < this._num; i++) {
                let st = new Star("res/particle/star" + id + ".png");
                this.addChild(st);
                this._list.push(st);
            }
        }
        shoot() {
            for (let i = 0; i < this._num; i++) {
                this._list[i].init(RandomUtil.randomInt(-600, 600), RandomUtil.randomInt(-250, -500), RandomUtil.randomInt(-300, 300));
            }
            Laya.timer.frameLoop(1, this, this.update);
        }
        update() {
            let dt = Laya.timer.delta / 1000;
            for (let i = 0; i < this._num; i++) {
                this._list[i].update(dt);
            }
        }
    }
    class Star extends Laya.Image {
        constructor(url) {
            super(url);
            this.vx = 0;
            this.vy = 0;
            this.r = 0;
            this.t = 0;
            this.anchorX = 0.5;
            this.anchorY = 0.5;
            this.scale(1.4, 1.4);
        }
        init(vx, vy, r) {
            this.x = 0;
            this.y = 0;
            this.vx = vx;
            this.vy = vy;
            this.t = 1;
            this.r = r;
        }
        update(dt) {
            this.x += this.vx * dt;
            this.t += dt;
            this.vy += 1000 * dt * this.t * this.t;
            this.y += this.vy * dt;
            this.rotation += this.r * dt;
        }
    }

    var PropType;
    (function (PropType) {
        PropType[PropType["None"] = 0] = "None";
        PropType[PropType["Hammer"] = 2] = "Hammer";
        PropType[PropType["Stick"] = 3] = "Stick";
    })(PropType || (PropType = {}));

    class GameScript extends Singleton {
        constructor() {
            super(...arguments);
            this.score = 0;
            this.startScore = 0;
            this.endScore = 0;
            this.propType = PropType.None;
        }
        reisterView(view) {
            this.view = view;
            this.addEvent();
            this.playHammerTween();
            this.playStickTween();
        }
        addEvent() {
            GameDispatcher.getInstance().on(EventName.START_ADD_TIMER, this, this.eableAddScoreTimer);
        }
        startGame(isContinue) {
            if (!isContinue) {
                UserModel.getInstance().currentLevelScore = 0;
            }
            this.score = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore;
            let level = UserModel.getInstance().level;
            this.startScore = UserModel.getInstance().getLevelGoalScore(level - 1);
            this.endScore = UserModel.getInstance().getLevelGoalScore(level);
            this.progressScore = this.endScore - this.startScore;
            this.updateScoreUI();
            this.propType = PropType.None;
            this.view.hammerBox.visible = false;
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
            this.getEcpm();
            console.error("游戏初始化主界面");
        }
        shufflePanel() {
            this.view.hammerBox.visible = false;
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
            this.propType = PropType.None;
            GameDispatcher.getInstance().event(EventName.SHUFFLE_STAR_PANEL);
        }
        eliminateOneStar() {
            if (this.propType != PropType.None) {
                this.propType = PropType.None;
                this.view.hammerBox.visible = false;
                this.view.stickBox1.visible = false;
                this.view.stickBox2.visible = false;
            }
            else {
                this.propType = PropType.Hammer;
                this.view.hammerBox.visible = true;
            }
        }
        replaceOneStar() {
            if (this.propType != PropType.None) {
                this.propType = PropType.None;
                this.view.hammerBox.visible = false;
                this.view.stickBox1.visible = false;
                this.view.stickBox2.visible = false;
            }
            else {
                this.propType = PropType.Stick;
                this.view.stickBox1.visible = true;
            }
        }
        eableAddScoreTimer() {
            Laya.timer.clear(this, this.addScore);
            Laya.timer.frameLoop(1, this, this.addScore);
            Laya.timer.frameLoop(1, this, this.updatePointsLable);
        }
        addScore() {
            let currentLevelScore = UserModel.getInstance().currentLevelScore;
            this.score = Math.floor(MathUtil.lerp(this.score, UserModel.getInstance().score + currentLevelScore, 0.2));
            if (UserModel.getInstance().score + currentLevelScore - this.score <= 10) {
                this.score = UserModel.getInstance().score + currentLevelScore;
                Laya.timer.clear(this, this.addScore);
            }
            this.updateScoreUI();
        }
        updateScoreUI() {
            this.view.txtScore.text = this.score + "";
            let subScore = this.score - this.startScore;
            let ratio = subScore / this.progressScore;
            if (ratio > 1) {
                ratio = 1;
            }
            this.view.imgProgress.width = 667 * ratio;
        }
        async playHammerTween() {
            this.view.icon1.visible = true;
            await TweenUtil.toAsync(this.view.hammer, { x: 353 }, 800, null);
            await TweenUtil.toAsync(this.view.hammer, { rotation: 30 }, 250, null);
            await TweenUtil.toAsync(this.view.hammer, { rotation: -20 }, 250, null);
            this.view.icon1.visible = false;
            await TweenUtil.toAsync(this.view.hammer, { x: 522 }, 350, null);
            this.playHammerTween();
        }
        async playStickTween() {
            this.view.icon2.skin = "res/ui/icon/star1.png";
            this.view.stick.x = 505;
            this.view.stick.visible = true;
            await TweenUtil.toAsync(this.view.stick, { x: 218, y: 171 }, 800, null);
            this.view.stickRect.visible = true;
            await TweenUtil.toAsync(this.view.stick, { x: 274, y: 92 }, 400, null);
            await TweenUtil.toAsync(this.view.stick, { x: 218, y: 171 }, 400, null);
            this.view.icon2.skin = "res/ui/icon/star5.png";
            await TweenUtil.delay(this.view.stick, 200);
            this.view.stick.visible = false;
            this.view.stickRect.visible = false;
            await TweenUtil.delay(this.view.stick, 300);
            this.playStickTween();
        }
        getPropType() {
            return this.propType;
        }
        setPropType(value) {
            this.propType = value;
        }
        updatePointsLable() {
            let local_score = Laya.LocalStorage.getItem("score");
            if (local_score == null) {
                local_score = "0元";
            }
            else {
                local_score = local_score + "元";
            }
            console.log("updatePointsLable 函数定时更新:" + local_score);
            this.view.points_lable.text = local_score;
        }
        getEcpm() {
            let appName = Laya.LocalStorage.getItem("appName");
            let authorization = Laya.LocalStorage.getItem("authorization");
            let baseURLNumber = AppConfig.baseURLBool;
            let baseUrl = "";
            if (baseURLNumber == 1) {
                baseUrl = AppConfig.baseUrlLocal;
            }
            else if (baseURLNumber == 2) {
                baseUrl = AppConfig.baseUrlTest;
            }
            else if (baseURLNumber == 3) {
                baseUrl = AppConfig.baseUrlOnline;
            }
            if (appName != null && authorization != null) {
                let url2 = baseUrl + "/game/showGameEcpm?authorization=" + authorization + "&appName=" + appName;
                let xhr = new Laya.HttpRequest();
                xhr.http.timeout = 10000;
                xhr.send(url2, null, "get");
                xhr.once(Laya.Event.COMPLETE, this, (json) => {
                    console.log(json);
                    let data = JSON.parse(json);
                    if (data.code == 1) {
                        console.log("返回值data:" + data.code);
                        console.log("返回值data:" + data.data.score);
                        console.log("返回值data:" + data.msg);
                        Laya.LocalStorage.setItem("score", data.data.score + "");
                        console.log("score:" + Laya.LocalStorage.getItem("score"));
                    }
                    else {
                        Laya.LocalStorage.setItem("score", 0 + "");
                    }
                });
            }
        }
    }

    var ParadeType;
    (function (ParadeType) {
        ParadeType[ParadeType["Good"] = 1] = "Good";
        ParadeType[ParadeType["Great"] = 2] = "Great";
        ParadeType[ParadeType["Amazing"] = 3] = "Amazing";
        ParadeType[ParadeType["Excellent"] = 4] = "Excellent";
    })(ParadeType || (ParadeType = {}));

    class ImgTween {
        static createImg(count) {
            let type;
            if (count >= 12) {
                type = ParadeType.Excellent;
                AudioManager.getInstance().playSound("excellent");
            }
            else if (count >= 7) {
                type = ParadeType.Amazing;
                AudioManager.getInstance().playSound("amazing");
            }
            else if (count >= 5) {
                type = ParadeType.Great;
                AudioManager.getInstance().playSound("great");
            }
            else if (count >= 4) {
                type = ParadeType.Good;
                AudioManager.getInstance().playSound("good");
            }
            let img;
            if (ImgTween.poolList.length <= 0) {
                img = new Laya.Image();
                img.anchorX = 0.5;
                img.anchorY = 0.5;
            }
            else {
                img = this.poolList.pop();
            }
            img.skin = "res/ui/game/parade_img" + type + ".png";
            img.scale(2, 2);
            return img;
        }
        static async playTween(img) {
            await TweenUtil.toAsync(img, { scaleX: 1, scaleY: 1 }, 300, null);
            await TweenUtil.delay(img, 100);
            img.visible = false;
            await TweenUtil.delay(img, 100);
            img.visible = true;
            await TweenUtil.delay(img, 100);
            img.visible = false;
            await TweenUtil.delay(img, 100);
            img.visible = true;
            await TweenUtil.delay(img, 100);
            img.visible = false;
            await TweenUtil.delay(img, 100);
            img.visible = true;
            ImgTween.recover(img);
        }
        static recover(img) {
            img.removeSelf();
            img.scale(2, 2);
            ImgTween.poolList.push(img);
        }
    }
    ImgTween.poolList = [];

    class Star$1 extends Laya.Sprite {
        constructor() {
            super();
            this.icon = new Laya.Image();
            this.icon.anchorX = 0.5;
            this.icon.anchorY = 0.5;
            this.icon.skin = "res/ui/icon/icon1.png";
            this.addChild(this.icon);
        }
        static CreateStar() {
            if (Star$1.poolList.length <= 0) {
                return new Star$1();
            }
            else {
                return Star$1.poolList.pop();
            }
        }
        posMoveToPos(x1, y1, x2, y2, delay = 0) {
            this.pos(x1, y1);
            let distance = Math.sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
            let time = distance / 0.9;
            Laya.Tween.to(this, { x: x2, y: y2 }, time, null, Laya.Handler.create(this, function () {
                GameDispatcher.getInstance().event(EventName.START_ADD_TIMER);
                this.recover();
            }), delay);
        }
        recover() {
            this.removeSelf();
            Star$1.poolList.push(this);
        }
    }
    Star$1.poolList = [];

    class StarItem extends ui.view.StarItemUI {
        constructor() {
            super();
            this.id = 1;
        }
        static createStarItem() {
            return new StarItem();
        }
        async scaleAnimation(time = 50) {
            Laya.Tween.clearAll(this.icon);
            await TweenUtil.toAsync(this.icon, { scaleX: 0.8, scaleY: 0.8 }, time, null);
            await TweenUtil.toAsync(this.icon, { scaleX: 1, scaleY: 1 }, time, null);
        }
        async continueScaleAnimation(time = 600) {
            await TweenUtil.toAsync(this.icon, { scaleX: 0.8, scaleY: 0.8 }, time, null);
            await TweenUtil.toAsync(this.icon, { scaleX: 1, scaleY: 1 }, time, null);
            this.continueScaleAnimation();
        }
        movePostion(x, y, time, delayTime = 0) {
            Laya.Tween.to(this, { x: x, y: y }, time, null, null, delayTime);
        }
        setId(value) {
            if (value <= 0) {
                return;
            }
            this.id = value;
            this.icon.skin = "res/ui/icon/star" + this.id + ".png";
        }
        clearScaleAnimation() {
            Laya.Tween.clearAll(this.icon);
        }
        recover() {
            this.destroy();
        }
    }
    StarItem.poolList = [];

    class StarPanel extends Laya.Sprite {
        constructor(view) {
            super();
            this.ITEM_WIDTH = 72;
            this.ITEM_HEIGHT = 72;
            this.PACE_X = 0;
            this.PACE_Y = 0;
            this.pMouse = new Laya.Point();
            this.pTemp = new Laya.Point();
            this.isAnimation = false;
            this.pointList = [];
            this.clickCount = 0;
            this.view = view;
            this.width = (this.ITEM_WIDTH + 2 * this.PACE_X) * 10;
            this.height = (this.ITEM_HEIGHT + 2 * this.PACE_Y) * 10;
            this.addEvent();
        }
        getItemPositionX(index) {
            return index * (this.ITEM_WIDTH + 2 * this.PACE_X) + this.PACE_X;
        }
        getItemPositionY(index) {
            return index * (this.ITEM_HEIGHT + 2 * this.PACE_Y) + this.PACE_Y;
        }
        addEvent() {
            this.on(Laya.Event.MOUSE_DOWN, this, this.onMouseDown);
            GameDispatcher.getInstance().on(EventName.SHUFFLE_STAR_PANEL, this, this.shufflePanel);
        }
        startGame(isContinue = false) {
            this.view.maskArea.visible = false;
            if (!isContinue || UserModel.getInstance().dataArr == null) {
                EliminateAlgorithm.getInstance().generateDataArr();
                this.dataArr = EliminateAlgorithm.getInstance().getDataArr();
                UserModel.getInstance().dataArr = this.dataArr.concat([]);
            }
            else {
                this.dataArr = UserModel.getInstance().dataArr.concat([]);
                EliminateAlgorithm.getInstance().setDataArr(this.dataArr);
            }
            this.clearPanel();
            this.initPanel();
            Laya.timer.once(800, this, function () {
                this.playStartTween();
                Laya.timer.once(2000, this, this.scaleAnimationTimer);
            });
        }
        playStartTween() {
            this.isAnimation = true;
            let maxTime = 0;
            for (let i = 0; i <= 9; i++) {
                let item;
                for (let j = 0; j <= 9; j++) {
                    item = this.itemArr[i][j];
                    if (item) {
                        let x = this.getItemPositionX(j);
                        let y = this.getItemPositionY(i);
                        if ((500 - i * i * 5 + 300 - j * j * 2 + (9 - i) * 40 + (9 - j) * 10) > maxTime) {
                            maxTime = 500 - i * i * 5 + 300 - j * j * 2, (9 - i) * 40 + (9 - j) * 10;
                        }
                        item.movePostion(x, y, 500 - i * i * 5 + 300 - j * j * 2, (9 - i) * 10 + (9 - j) * 10);
                    }
                }
            }
            Laya.timer.once(maxTime, this, function () {
                this.isAnimation = false;
            });
        }
        onMouseDown() {
            if (this.isAnimation) {
                return;
            }
            this.pMouse.setTo(Laya.MouseManager.instance.mouseX, Laya.MouseManager.instance.mouseY);
            this.pTemp = this.globalToLocal(this.pMouse);
            let i = Math.floor(this.pTemp.y / (this.ITEM_HEIGHT + 2 * this.PACE_Y));
            let j = Math.floor(this.pTemp.x / (this.ITEM_WIDTH + 2 * this.PACE_X));
            let id = this.dataArr[i][j];
            if (id <= 0) {
                return;
            }
            this.clickCount++;
            console.log("点击次数:" + this.clickCount);
            if (this.clickCount == 3) {
                UIMgr.show(UIDefine.UIAddDiamondCtl);
                this.clickCount = 0;
            }
            let item = this.itemArr[i][j];
            item && item.scaleAnimation();
            let propType = GameScript.getInstance().getPropType();
            if (propType == PropType.None) {
                let isSuccess = EliminateAlgorithm.getInstance().clickEliminate(i, j);
                if (isSuccess) {
                    let closeList = EliminateAlgorithm.getInstance().getCloseList();
                    UserModel.getInstance().addScore(closeList.length);
                    console.log("消除位置:", closeList);
                    this.createMoveStar(closeList.concat([]), id);
                    this.clearPointList();
                    this.updatePanel();
                }
            }
            else if (propType == PropType.Hammer) {
                this.eliminateOneStar(i, j, id);
                this.view.hammerBox.visible = false;
                GameScript.getInstance().setPropType(PropType.None);
                UserModel.getInstance().diamond -= 50;
                this.moveTweenBottom();
            }
            else {
                this.view.stickBox2.visible = true;
                let x = this.getItemPositionX(j);
                let y = this.getItemPositionY(i);
                let point = this.localToGlobal(new Laya.Point(x + this.ITEM_WIDTH / 2, y + this.ITEM_HEIGHT / 2));
                this.view.stickBox2.y = point.y - 200;
                this.view.stickBox2.x = MathUtil.clamp(point.x, 227, 520);
                let arr = [1, 2, 3, 4, 5];
                arr.splice(arr.indexOf(id), 1);
                for (let k = 1; k <= 4; k++) {
                    this.view["star" + k].off(this, this.replaceOneStar);
                    this.view["star" + k].skin = "res/ui/icon/star" + arr[k - 1] + ".png";
                    this.view["star" + k].on(Laya.Event.CLICK, this, this.replaceOneStar, [i, j, arr[k - 1]]);
                }
            }
        }
        moveTweenBottom() {
            let maxTime = 1;
            for (let i = 9; i >= 0; i--) {
                for (let j = 0; j <= 9; j++) {
                    let tempI = i;
                    let id = this.dataArr[tempI][j];
                    if (id <= 0) {
                        continue;
                    }
                    while (tempI < 9) {
                        tempI++;
                        if (this.dataArr[tempI][j] > 0) {
                            tempI--;
                            break;
                        }
                    }
                    if (tempI != i) {
                        let item = this.itemArr[i][j];
                        this.dataArr[i][j] = 0;
                        this.dataArr[tempI][j] = id;
                        this.itemArr[i][j] = null;
                        this.itemArr[tempI][j] = item;
                        item.movePostion(this.getItemPositionX(j), this.getItemPositionY(tempI), (tempI - i) * 50);
                        if ((tempI - i) * 50 > maxTime) {
                            maxTime = (tempI - i) * 50;
                        }
                    }
                }
            }
            Laya.timer.once(maxTime + 200, this, this.moveTweenLeft);
        }
        moveTweenLeft() {
            let sStarJ = -1;
            let eStarJ = -1;
            let sEmptyJ = -1;
            for (let j = 0; j <= 9; j++) {
                if (this.dataArr[9][j] <= 0) {
                    sEmptyJ = j;
                    break;
                }
            }
            if (sEmptyJ < 0) {
                this.isAnimation = false;
                let restEableEliminatePointList = EliminateAlgorithm.getInstance().restElimiatePointList();
                if (restEableEliminatePointList.length > 0) {
                    let arrPoint = restEableEliminatePointList[Math.floor(Math.random() * restEableEliminatePointList.length)];
                    for (let i = 0; i < arrPoint.length; i++) {
                        let point = new Laya.Point();
                        point.setTo(arrPoint[i].x, arrPoint[i].y);
                        this.pointList.push(point);
                    }
                    console.log("提示的可消除的星星:", this.pointList);
                }
                else {
                    this.playPanelAlphaTween();
                }
                UserModel.getInstance().dataArr = this.dataArr;
                return;
            }
            for (let j = 0; j <= 9; j++) {
                if (this.dataArr[9][j] > 0 && j > sEmptyJ) {
                    sStarJ = j;
                    break;
                }
            }
            if (sStarJ < sEmptyJ) {
                this.isAnimation = false;
                let restEableEliminatePointList = EliminateAlgorithm.getInstance().restElimiatePointList();
                if (restEableEliminatePointList.length > 0) {
                    let arrPoint = restEableEliminatePointList[Math.floor(Math.random() * restEableEliminatePointList.length)];
                    for (let i = 0; i < arrPoint.length; i++) {
                        let point = new Laya.Point();
                        point.setTo(arrPoint[i].x, arrPoint[i].y);
                        this.pointList.push(point);
                    }
                }
                else {
                    this.playPanelAlphaTween();
                }
                UserModel.getInstance().dataArr = this.dataArr;
                return;
            }
            for (let j = sStarJ + 1; j <= 9; j++) {
                if (this.dataArr[9][j] <= 0) {
                    eStarJ = j - 1;
                    break;
                }
                else {
                    eStarJ = 9;
                }
            }
            if (eStarJ < 0) {
                eStarJ = sStarJ;
            }
            let num = sStarJ - sEmptyJ;
            for (let i = 0; i <= 9; i++) {
                for (let j = sStarJ; j <= eStarJ; j++) {
                    this.dataArr[i][j - num] = this.dataArr[i][j];
                    this.dataArr[i][j] = 0;
                    let item = this.itemArr[i][j];
                    this.itemArr[i][j] = null;
                    this.itemArr[i][j - num] = item;
                    item && item.movePostion(this.getItemPositionX(j - num), this.getItemPositionY(i), num * 50, 0);
                }
            }
            Laya.timer.once(num * 50, this, function () {
                this.moveTweenLeft();
            });
        }
        clearPanel() {
            if (this.itemArr) {
                for (let i = 0; i <= 9; i++) {
                    for (let j = 0; j <= 9; j++) {
                        if (this.dataArr[i][j] > 0) {
                            let item = this.itemArr[i][j];
                            item && item.recover();
                        }
                    }
                }
            }
            this.itemArr = [];
        }
        initPanel() {
            for (let i = 0; i <= 9; i++) {
                let arr = [];
                let item;
                for (let j = 0; j <= 9; j++) {
                    let id = this.dataArr[i][j];
                    if (id > 0) {
                        item = StarItem.createStarItem();
                        item.setId(id);
                        this.addChild(item);
                        let x = this.getItemPositionX(j);
                        let y = this.getItemPositionY(i);
                        item.pos(x, y - item.height - this.height - this.parent.y);
                        arr.push(item);
                    }
                    else {
                        arr.push(null);
                    }
                }
                this.itemArr.push(arr);
            }
        }
        updatePanel() {
            for (let i = 0; i <= 9; i++) {
                let item;
                for (let j = 0; j <= 9; j++) {
                    if (this.dataArr[i][j] <= 0) {
                        item = this.itemArr[i][j];
                        item && item.recover();
                        this.itemArr[i][j] = null;
                    }
                }
            }
            this.isAnimation = true;
            Laya.timer.once(100, this, this.moveTweenBottom);
        }
        shufflePanel() {
            UserModel.getInstance().diamond -= 50;
            EliminateAlgorithm.getInstance().shuffle();
            this.clearPanel();
            for (let i = 0; i <= 9; i++) {
                let arr = [];
                let item;
                for (let j = 0; j <= 9; j++) {
                    let id = this.dataArr[i][j];
                    if (id > 0) {
                        item = StarItem.createStarItem();
                        item.setId(id);
                        this.addChild(item);
                        let x = this.getItemPositionX(j);
                        let y = this.getItemPositionY(i);
                        item.pos(x, y);
                        arr.push(item);
                    }
                    else {
                        arr.push(null);
                    }
                }
                this.itemArr.push(arr);
            }
            this.clearPointList();
        }
        eliminateOneStar(i, j, id = 1) {
            let isSuccess = EliminateAlgorithm.getInstance().eliminateOneStar(i, j);
            if (isSuccess) {
                this.createMoveStar([new Laya.Point(i, j)], id);
                let item = this.itemArr[i][j];
                item.recover();
            }
            this.isAnimation = true;
            Laya.timer.once(100, this, this.moveTweenBottom);
        }
        replaceOneStar(i, j, value) {
            let isSuccess = EliminateAlgorithm.getInstance().replaceOneStar(i, j, value);
            if (isSuccess) {
                this.itemArr[i][j].setId(value);
            }
            GameScript.getInstance().setPropType(PropType.None);
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
            UserModel.getInstance().diamond -= 50;
            this.clearPointList();
        }
        createMoveStar(pointArr, id = 1) {
            for (let i = 0; i < pointArr.length; i++) {
                let point = new Laya.Point(pointArr[i].x, pointArr[i].y);
                point.setTo(this.getItemPositionX(point.y), this.getItemPositionY(point.x));
                point = this.localToGlobal(point, true);
                point.setTo(point.x + this.ITEM_WIDTH / 2, point.y + this.ITEM_HEIGHT / 2);
                let fxStar = new FxStar(id);
                this.view.addChild(fxStar);
                fxStar.shoot();
                fxStar.pos(point.x, point.y);
                Laya.timer.once(2000, this, function () {
                    fxStar.destroy();
                });
                let star = Star$1.CreateStar();
                this.view.addChild(star);
                star.posMoveToPos(point.x, point.y, 416, 150, 200);
            }
            let count = Math.ceil(pointArr.length / 2);
            for (let i = 0; i <= count; i++) {
                Laya.timer.once(100 * i, this, function () {
                    AudioManager.getInstance().playSound("eliminate");
                });
            }
            if (pointArr.length >= 4) {
                Laya.timer.once(200, this, function () {
                    let img = ImgTween.createImg(pointArr.length);
                    this.view.addChild(img);
                    img.pos(this.view.width / 2, this.view.height / 2);
                    ImgTween.playTween(img);
                });
            }
        }
        scaleAnimationTimer() {
            if (this.pointList.length > 0) {
                for (let i = 0; i < this.pointList.length; i++) {
                    let x = this.pointList[i].x;
                    let y = this.pointList[i].y;
                    let item = this.itemArr[x][y];
                    if (item) {
                        item.continueScaleAnimation();
                    }
                }
            }
        }
        clearPointList() {
            Laya.timer.clear(this, this.scaleAnimationTimer);
            for (let i = 0; i < this.pointList.length; i++) {
                let x = this.pointList[i].x;
                let y = this.pointList[i].y;
                let item = this.itemArr[x][y];
                if (item) {
                    item.clearScaleAnimation();
                    item.icon.scale(1, 1);
                }
                this.pointList[i].recover();
            }
            this.pointList = [];
            Laya.timer.once(2000, this, this.scaleAnimationTimer);
        }
        async playPanelAlphaTween() {
            this.view.maskArea.visible = true;
            let isPass = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore >= UserModel.getInstance().getLevelGoalScore(UserModel.getInstance().level);
            await TweenUtil.toAsync(this, { alpha: 0.3 }, 400);
            await TweenUtil.toAsync(this, { alpha: 1 }, 400);
            await TweenUtil.toAsync(this, { alpha: 0.3 }, 400);
            await TweenUtil.toAsync(this, { alpha: 1 }, 400);
            await TweenUtil.toAsync(this, { alpha: 0.3 }, 400);
            await TweenUtil.toAsync(this, { alpha: 1 }, 400);
            UserModel.getInstance().dataArr = null;
            UserModel.getInstance().diamond += 1;
            let index = 0;
            if (isPass) {
                for (let i = 0; i <= 9; i++) {
                    for (let j = 0; j <= 9; j++) {
                        let id = this.dataArr[i][j];
                        if (id > 0) {
                            index++;
                            let time = index * 80 - index * index * 8;
                            if (time < 0) {
                                time = 0;
                            }
                            Laya.timer.once(time, this, function () {
                                let point = new Laya.Point(j, i);
                                point.setTo(this.getItemPositionX(point.x), this.getItemPositionY(point.y));
                                point = this.localToGlobal(point, true);
                                point.setTo(point.x + this.ITEM_WIDTH / 2, point.y + this.ITEM_HEIGHT / 2);
                                let fxStar = new FxStar(id);
                                this.view.addChild(fxStar);
                                fxStar.shoot();
                                fxStar.pos(point.x, point.y);
                                let item = this.itemArr[i][j];
                                this.itemArr[i][j] = null;
                                item.recover();
                                Laya.timer.once(2000, this, function () {
                                    fxStar.destroy();
                                });
                            });
                        }
                    }
                }
                UserModel.getInstance().score += UserModel.getInstance().currentLevelScore;
                UserModel.getInstance().level += 1;
                Laya.timer.once(1000, this, function () {
                    UIMgr.show(UIDefine.UIGameVictoryCtl);
                });
            }
            else {
                Laya.timer.once(1000, this, function () {
                    UIMgr.show(UIDefine.UIGameFailCtl);
                });
            }
        }
    }

    class UIGameCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnDebug1, Laya.Event.CLICK, this.onDebug, [1]],
                [this.view.btnDebug2, Laya.Event.CLICK, this.onDebug, [2]],
                [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
                [this.view.myBtn, Laya.Event.CLICK, this.clickMyBtn, null],
                [this.view.txtHammerCancel, Laya.Event.CLICK, this.clickTxtHanmmerCancel, null],
                [this.view.txtStickCancel, Laya.Event.CLICK, this.clickTxtStickCancel, null],
                [this.view.btnCloseStickBox, Laya.Event.CLICK, this.clickBtnCloseStickBox, null],
                [GameDispatcher.getInstance(), EventName.UPDATE_LEVEL, this.updateLevelUI, null],
                [GameDispatcher.getInstance(), EventName.GAME_START, this.startGame, null],
                [GameDispatcher.getInstance(), EventName.CLOSE_GAME_VIEW, this.onClose, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/game.atlas"
            ];
        }
        uiView() {
            return ui.dialog.GameUI;
        }
        onAdapter(w, h) {
            this.view.txtLevel2.y = h / 2;
            this.view.txtGoal2.y = h / 2 + 50;
        }
        onLoad() {
            this.initStarPanel();
            this.gameScript = GameScript.getInstance();
            this.gameScript.reisterView(this.view);
        }
        initStarPanel() {
            this.starPanel = new StarPanel(this.view);
            this.starPanel.x = 15;
            this.view.panelNode.addChild(this.starPanel);
        }
        onShow(isContinue) {
            this.startGame(isContinue);
            PlatformAdapter.getInstance().showInterstitial();
            PlatformAdapter.getInstance().showBanner();
        }
        onHide() {
            PlatformAdapter.getInstance().hideBanner();
        }
        startGame(isContinue = false) {
            if (!isContinue) {
                UserModel.getInstance().currentLevelScore = 0;
            }
            this.updateLevelUI();
            this.updateGoalUI();
            this.gameScript.startGame(isContinue);
            this.playStartTween();
            this.starPanel.startGame(isContinue);
        }
        async playStartTween() {
            this.view.txtLevel2.x = 1200;
            this.view.txtGoal2.x = 1200;
            TweenUtil.toAsync(this.view.txtGoal2, { x: 375 }, 400, null);
            await TweenUtil.toAsync(this.view.txtLevel2, { x: 375 }, 300, null);
            await TweenUtil.delay(this.view.txtGoal2, 500);
            TweenUtil.toAsync(this.view.txtLevel2, { x: -400 }, 300, null);
            TweenUtil.toAsync(this.view.txtGoal2, { x: -400 }, 300, null);
        }
        updateDiamondUI() {
            console.error("--UIGameCtl--updateDiamondUI--");
        }
        updateLevelUI() {
            this.view.txtLevel.text = "关卡：" + UserModel.getInstance().level;
            this.view.txtLevel2.text = "关卡：" + UserModel.getInstance().level;
            this.view.level_lable.text = "level: " + UserModel.getInstance().level;
        }
        updateGoalUI() {
            this.view.txtGoal.text = "目标" + UserModel.getInstance().getLevelGoalScore(UserModel.getInstance().level);
            this.view.txtGoal2.text = "目标" + UserModel.getInstance().getLevelGoalScore(UserModel.getInstance().level);
        }
        clickBtnRefresh() {
            let diamond = UserModel.getInstance().diamond;
            if (diamond < 50) {
                Message.show("钻石不足");
                UIMgr.show(UIDefine.UIAddDiamondCtl);
            }
            else {
                this.gameScript.shufflePanel();
            }
        }
        clickMyBtn() {
            console.info("我被调用了");
        }
        clickBtnHammer() {
            let diamond = UserModel.getInstance().diamond;
            if (diamond < 50) {
                Message.show("钻石不足");
                UIMgr.show(UIDefine.UIAddDiamondCtl);
            }
            else {
                this.gameScript.eliminateOneStar();
            }
        }
        clickBtnStick() {
            let diamond = UserModel.getInstance().diamond;
            if (diamond < 50) {
                Message.show("钻石不足");
                UIMgr.show(UIDefine.UIAddDiamondCtl);
            }
            else {
                this.gameScript.replaceOneStar();
            }
        }
        clickTxtHanmmerCancel() {
            this.gameScript.setPropType(PropType.None);
            this.view.hammerBox.visible = false;
        }
        clickTxtStickCancel() {
            this.gameScript.setPropType(PropType.None);
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
        }
        clickBtnCloseStickBox() {
            this.gameScript.setPropType(PropType.None);
            this.view.stickBox1.visible = false;
            this.view.stickBox2.visible = false;
        }
        clickBtnClose() {
            this.onClose();
        }
        onClose() {
            this.hide();
        }
        onDebug(value) {
            if (value == 1) {
                console.log(EliminateAlgorithm.getInstance().getDataArr());
            }
        }
    }

    class FontUtil {
        static registerBitMapFont(name, path) {
            FontUtil.loadFont(name, path);
        }
        static loadFont(name, path) {
            var bitmapFont = new Laya.BitmapFont();
            bitmapFont.loadFont(path, new Laya.Handler(this, FontUtil.onFontLoaded, [name, bitmapFont]));
        }
        static onFontLoaded(name, bitmapFont) {
            Laya.Text.registerBitmapFont(name, bitmapFont);
        }
    }

    class UIGameVictoryCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
                [this.view.btnNext, Laya.Event.CLICK, this.clickBtnNext, null],
                [this.view.btnParade, Laya.Event.CLICK, this.clickBtnParade, null],
                [this.view.btnScore, Laya.Event.CLICK, this.clickBtnScore, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/game_result.atlas"
            ];
        }
        uiView() {
            return ui.dialog.GameVictoryUI;
        }
        onAdapter(w, h) {
        }
        onLoad() {
        }
        onShow() {
            this.view.txtLevel.text = "第" + (UserModel.getInstance().level - 1) + "关";
            this.view.txtScore.text = UserModel.getInstance().score + "";
            this.view.currScore.text = "本局增加积分：" + UserModel.getInstance().currentLevelScore + "";
            this.view.imgHalo.rotation = 0;
            Laya.timer.frameLoop(1, this, this.rotateHaloIcon);
            PlatformAdapter.getInstance().showInterstitial();
            this.saveGameMsg();
        }
        clickBtnNext() {
            UserModel.getInstance().currentLevelScore = 0;
            GameDispatcher.getInstance().event(EventName.GAME_START, true);
            this.clearTimer();
            this.hide();
        }
        clickBtnParade() {
            PlatformAdapter.getInstance().shareAppMessage((res) => function () {
                if (res) {
                    Message.show("分享成功");
                }
            });
        }
        clickBtnClose() {
            GameDispatcher.getInstance().event(EventName.CLOSE_GAME_VIEW);
            this.hide();
            this.clearTimer();
        }
        clickBtnScore() {
            if (Laya.Browser.onTTMiniGame) {
                PlatformAdapter.getInstance().showVideoAd((res) => {
                    if (res) {
                    }
                });
                return;
            }
            UserModel.getInstance().score = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore;
            UserModel.getInstance().currentLevelScore = 0;
            GameDispatcher.getInstance().event(EventName.GAME_START, true);
            this.clearTimer();
            this.hide();
        }
        rotateHaloIcon() {
            this.view.imgHalo.rotation += 1;
        }
        clearTimer() {
            Laya.timer.clear(this, this.rotateHaloIcon);
        }
        saveGameMsg() {
            Log.e("------被调用了-----");
            let base_url = "";
            let authorization = Laya.LocalStorage.getItem("authorization");
            let Happy_Eliminate_Game = JSON.parse(Laya.LocalStorage.getItem("Happy_Eliminate_Game"));
            let baseURLNumber = AppConfig.baseURLBool;
            let baseUrl = "";
            if (baseURLNumber == 1) {
                baseUrl = AppConfig.baseUrlLocal;
            }
            else if (baseURLNumber == 2) {
                baseUrl = AppConfig.baseUrlTest;
            }
            else if (baseURLNumber == 3) {
                baseUrl = AppConfig.baseUrlOnline;
            }
            let url = baseUrl + "/secure/updateGameMsg";
            var data1 = {
                "level": Happy_Eliminate_Game['level'],
                "score": Happy_Eliminate_Game['score'],
                "diamond": Happy_Eliminate_Game['diamond'],
                "currentLevelScore": Happy_Eliminate_Game['currentLevelScore']
            };
            var xhr = new XMLHttpRequest();
            xhr.withCredentials = true;
            xhr.addEventListener("readystatechange", function () {
                if (this.readyState === 4) {
                    console.log(this.responseText);
                    Log.e("这是成功返回的值");
                }
            });
            xhr.open("POST", url);
            xhr.setRequestHeader("authorization", authorization);
            xhr.setRequestHeader("Content-Type", "application/json");
            xhr.send(JSON.stringify(data1));
        }
    }

    class UIAddDiamondCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
                [this.view.btnShare, Laya.Event.CLICK, this.clickBtnShare, null],
                [this.view.btnWatch, Laya.Event.CLICK, this.clickBtnWatch, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/add_diamond.atlas"
            ];
        }
        uiView() {
            return ui.dialog.AddDiamondUI;
        }
        onAdapter(w, h) {
        }
        onLoad() {
        }
        onShow() {
            this.view.img.scale(0, 0);
            this.tweenAnimation();
            this.view.btnShare.visible = false;
            this.view.btnWatch.visible = true;
            PlatformAdapter.getInstance().showInterstitial();
        }
        async tweenAnimation() {
            await TweenUtil.toAsync(this.view.img, { scaleX: 1.2, scaleY: 1.2 }, 300, null);
            await TweenUtil.toAsync(this.view.img, { scaleX: 0.8, scaleY: 0.8 }, 150, null);
            await TweenUtil.toAsync(this.view.img, { scaleX: 1, scaleY: 1 }, 150, null);
        }
        clickBtnShare() {
            UserModel.getInstance().diamond += 5;
            this.clickBtnClose();
        }
        static getAndroidUpdateEcpm() {
            let appName = Laya.LocalStorage.getItem("appName");
            let authorization = Laya.LocalStorage.getItem("authorization");
            let baseURLNumber = AppConfig.baseURLBool;
            let baseUrl = "";
            if (baseURLNumber == 1) {
                baseUrl = AppConfig.baseUrlLocal;
            }
            else if (baseURLNumber == 2) {
                baseUrl = AppConfig.baseUrlTest;
            }
            else if (baseURLNumber == 3) {
                baseUrl = AppConfig.baseUrlOnline;
            }
            if (appName != null && authorization != null) {
                let url2 = baseUrl + "/game/showGameEcpm?authorization=" + authorization + "&appName=" + appName;
                let xhr = new Laya.HttpRequest();
                xhr.http.timeout = 10000;
                xhr.send(url2, null, "get");
                xhr.once(Laya.Event.COMPLETE, this, (json) => {
                    console.log(json);
                    let data = JSON.parse(json);
                    if (data.code == 1) {
                        console.log("返回值data:" + data.code);
                        console.log("返回值data:" + data.data.score);
                        console.log("返回值data:" + data.msg);
                        Laya.LocalStorage.setItem("score", data.data.score + "");
                        console.log("score:" + Laya.LocalStorage.getItem("score"));
                    }
                    else {
                        Laya.LocalStorage.setItem("score", 0 + "");
                    }
                });
            }
        }
        static getAndroidToken(token, appName) {
            console.log("--getAndroidToken的值--token:" + token);
            Laya.LocalStorage.setItem("authorization", token);
            let authorization = Laya.LocalStorage.getItem("authorization");
            console.log("从游戏本地取出来的token值：" + authorization);
            console.log("--getAndroidToken的值--appName:" + appName);
            Laya.LocalStorage.setItem("appName", appName);
            let local_appName = Laya.LocalStorage.getItem("appName");
            console.log("从游戏本地取出来的appName值：" + local_appName);
        }
        clickBtnWatch() {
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
        clickBtnClose() {
            Laya.Tween.to(this.view.content, { scaleX: 0, scaleY: 0 }, 200, null, Laya.Handler.create(this, function () {
                this.view.content.scale(1, 1);
                this.hide();
            }));
        }
    }
    if (Laya.Browser.window) {
        Laya.Browser.window.UIAddDiamondCtl = UIAddDiamondCtl;
    }

    class UIGameFailCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnClose, Laya.Event.CLICK, this.onClose, null],
                [this.view.btnAgain, Laya.Event.CLICK, this.clickBtnAgain, null],
                [this.view.btnBattle, Laya.Event.CLICK, this.clickBtnBattle, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/game_result.atlas"
            ];
        }
        uiView() {
            return ui.dialog.GameFailUI;
        }
        onAdapter(w, h) {
        }
        onLoad() {
        }
        onShow() {
            this.view.txtScore.text = UserModel.getInstance().score + UserModel.getInstance().currentLevelScore + "";
            PlatformAdapter.getInstance().showInterstitial();
        }
        clickBtnAgain() {
            UserModel.getInstance().currentLevelScore = 0;
            UserModel.getInstance().score = 0;
            GameDispatcher.getInstance().event(EventName.GAME_START);
            this.hide();
        }
        clickBtnBattle() {
            UserModel.getInstance().currentLevelScore = 0;
            GameDispatcher.getInstance().event(EventName.GAME_START, true);
            this.hide();
        }
        onClose() {
            UserModel.getInstance().currentLevelScore = 0;
            UserModel.getInstance().score = 0;
            this.hide();
            GameDispatcher.getInstance().event(EventName.CLOSE_GAME_VIEW);
        }
    }

    class UIIsRestartGameCtl extends UIBaseCtl {
        constructor() {
            super(...arguments);
            this.isEnterGame = true;
            this.isContinue = false;
        }
        uiEventList() {
            return [
                [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
                [this.view.btnRestart, Laya.Event.CLICK, this.clickBtnRestart, null],
                [this.view.btnContinue, Laya.Event.CLICK, this.clickBtnContinue, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/add_diamond.atlas"
            ];
        }
        uiView() {
            return ui.dialog.IsRestartGameUI;
        }
        onAdapter(w, h) {
        }
        onLoad() {
        }
        onShow() {
            this.view.img.scale(0, 0);
            this.tweenAnimation();
            PlatformAdapter.getInstance().showInterstitial();
        }
        async tweenAnimation() {
            await TweenUtil.toAsync(this.view.img, { scaleX: 1.2, scaleY: 1.2 }, 300, null);
            await TweenUtil.toAsync(this.view.img, { scaleX: 0.8, scaleY: 0.8 }, 150, null);
            await TweenUtil.toAsync(this.view.img, { scaleX: 1, scaleY: 1 }, 150, null);
        }
        clickBtnRestart() {
            UserModel.getInstance().level = 1;
            UserModel.getInstance().score = 0;
            this.isContinue = false;
            this.isEnterGame = true;
            this.clickBtnClose();
        }
        clickBtnContinue() {
            this.dataArr = UserModel.getInstance().dataArr;
            this.isContinue = true;
            this.isEnterGame = true;
            if (this.dataArr != null) {
                this.moveToBottom();
            }
            this.clickBtnClose();
        }
        clickBtnClose() {
            Laya.Tween.to(this.view.content, { scaleX: 0, scaleY: 0 }, 200, null, Laya.Handler.create(this, function () {
                this.view.content.scale(1, 1);
                this.hide();
                if (this.isEnterGame) {
                    UIMgr.show(UIDefine.UIGameCtl, this.isContinue);
                }
                this.isEnterGame = false;
            }));
        }
        moveToBottom() {
            let maxTime = 1;
            for (let i = 9; i >= 0; i--) {
                for (let j = 0; j <= 9; j++) {
                    let tempI = i;
                    let id = this.dataArr[tempI][j];
                    if (id <= 0) {
                        continue;
                    }
                    while (tempI < 9) {
                        tempI++;
                        if (this.dataArr[tempI][j] > 0) {
                            tempI--;
                            break;
                        }
                    }
                }
            }
            this.moveToLeft();
        }
        moveToLeft() {
            let sStarJ = -1;
            let eStarJ = -1;
            let sEmptyJ = -1;
            for (let j = 0; j <= 9; j++) {
                if (this.dataArr[9][j] <= 0) {
                    sEmptyJ = j;
                    break;
                }
            }
            if (sEmptyJ < 0) {
                return;
            }
            for (let j = 0; j <= 9; j++) {
                if (this.dataArr[9][j] > 0 && j > sEmptyJ) {
                    sStarJ = j;
                    break;
                }
            }
            if (sStarJ < sEmptyJ) {
                return;
            }
            for (let j = sStarJ + 1; j <= 9; j++) {
                if (this.dataArr[9][j] <= 0) {
                    eStarJ = j - 1;
                    break;
                }
                else {
                    eStarJ = 9;
                }
            }
            if (eStarJ < 0) {
                eStarJ = sStarJ;
            }
            let num = sStarJ - sEmptyJ;
            for (let i = 0; i <= 9; i++) {
                for (let j = sStarJ; j <= eStarJ; j++) {
                    this.dataArr[i][j - num] = this.dataArr[i][j];
                    this.dataArr[i][j] = 0;
                }
            }
        }
    }

    class StringUtil {
        constructor() {
        }
        static stringCut(maxChars, str, suffix = "...") {
            if (str == "") {
                return str;
            }
            let toCodePoint = function (unicodeSurrogates) {
                let r = [], c = 0, p = 0, i = 0;
                while (i < unicodeSurrogates.length) {
                    let pos = i;
                    c = unicodeSurrogates.charCodeAt(i++);
                    if (c == 0xfe0f) {
                        continue;
                    }
                    if (p) {
                        let value = (0x10000 + ((p - 0xD800) << 10) + (c - 0xDC00));
                        r.push({
                            v: value,
                            pos: pos
                        });
                        p = 0;
                    }
                    else if (0xD800 <= c && c <= 0xDBFF) {
                        p = c;
                    }
                    else {
                        r.push({
                            v: c,
                            pos: pos
                        });
                    }
                }
                return r;
            };
            maxChars *= 2;
            let codeArr = toCodePoint(str);
            let numChar = 0;
            let index = 0;
            for (let i = 0; i < codeArr.length; ++i) {
                let code = codeArr[i].v;
                let add = 1;
                if (code >= 128) {
                    add = 2;
                }
                if (numChar + add > maxChars) {
                    break;
                }
                index = i;
                numChar += add;
            }
            if (codeArr.length - 1 == index) {
                return str;
            }
            let more = suffix ? 1 : 0;
            return str.substring(0, codeArr[index - more].pos + 1) + suffix;
        }
        static numformat(value) {
            if (value > 1000000000000000) {
                return (value / 1000000000000000).toFixed(1) + "a";
            }
            if (value > 1000000000000) {
                return (value / 1000000000000).toFixed(1) + "T";
            }
            if (value > 1000000000) {
                return (value / 1000000000).toFixed(1) + "B";
            }
            if (value > 10000000) {
                return (value / 1000000).toFixed(1) + "M";
            }
            if (value > 100000) {
                return (value / 1000).toFixed(1) + "K";
            }
            return value + "";
        }
        static getDan(level) {
            let arr1 = [5 * 45, 10 * 45, 15 * 45, 20 * 45, 25 * 45, 30 * 45, 35 * 45, 40 * 45];
            let arr2 = ["一", "二", "三", "四", "五"];
            let arrDan = ["青铜", "白银", "黄金", "铂金", "钻石", "大师", "宗师", "王者"];
            let str = "";
            let num = 0;
            for (let i = 0; i < 8; i++) {
                if (level <= arr1[i]) {
                    str = arrDan[i];
                    if (i == 0) {
                        num = level;
                    }
                    else {
                        num = level - arr1[i - 1];
                    }
                    break;
                }
            }
            num = Math.ceil(num / 45);
            return str + arr2[num - 1];
        }
    }

    class RankItem extends ui.view.RankItemUI {
        set dataSource(data) {
            if (data) {
                if (data.id <= 3) {
                    this.rank.skin = "res/ui/rank/rank" + data.id + ".png";
                    this.rank.visible = true;
                    this.txtRank.visible = false;
                }
                else {
                    this.rank.visible = false;
                    this.txtRank.visible = true;
                    this.txtRank.text = data.id + "";
                }
                this.txtName.text = StringUtil.stringCut(8, data.nickname);
                this.avatar.skin = data.avatar;
                this.txtScore.text = StringUtil.numformat(data.score);
            }
        }
    }

    class UIRankCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
                [GameDispatcher.getInstance(), EventName.UPDATE_RANK_LIST, this.updateRankList, null]
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/rank.atlas"
            ];
        }
        uiView() {
            return ui.dialog.RankUI;
        }
        onAdapter(w, h) {
            let ratio = h / w;
            let scaleRatio = 1;
            if (ratio < 1.95) {
                scaleRatio = 1 - (1.95 - ratio) * 0.5;
            }
            else {
                scaleRatio = 1;
            }
            this.view.content.scale(scaleRatio, scaleRatio);
        }
        onLoad() {
            this.view.list.scrollBar.visible = false;
            this.view.list.itemRender = RankItem;
        }
        onShow() {
            this.view.list.visible = false;
            RequestController.getInstance().requestRankList();
        }
        updateRankList(data) {
            this.view.list.array = data;
            this.view.list.visible = true;
        }
        clickBtnClose() {
            this.hide();
        }
    }

    class TimeUtil {
        constructor() {
        }
        static getTime(time) {
            let timeStr = "";
            let second = time % 60;
            let minute = Math.floor(time / 60);
            if (minute >= 60) {
                time = Math.floor(minute / 60);
                timeStr += time > 9 ? time : "0" + time;
                timeStr = timeStr.concat(":");
                minute = minute % 60;
                timeStr += minute > 9 ? minute : "0" + minute;
                timeStr = timeStr.concat(":");
                timeStr += second > 9 ? second : "0" + second;
            }
            else {
                timeStr = timeStr.concat("00:");
                timeStr += minute > 9 ? minute : "0" + minute;
                timeStr = timeStr.concat(":");
                timeStr += second > 9 ? second : "0" + second;
            }
            return timeStr;
        }
        static getTime2(time) {
            let timeStr = "";
            let second = time % 60;
            let minute = Math.floor(time / 60);
            timeStr += minute > 9 ? minute : "0" + minute;
            timeStr = timeStr.concat(":");
            timeStr += second > 9 ? second : "0" + second;
            return timeStr;
        }
        static convertTime(time, format = "DD hh:mm:ss") {
            let d = Math.floor(time / 86400000);
            let hor = Math.floor(time % 86400000 / 3600000);
            let min = Math.floor(time % 86400000 % 3600000 / 60000);
            let sec = Math.floor(time % 86400000 % 3600000 % 60000 / 1000);
            let DD = d + "";
            if (DD == "0")
                DD = "";
            let hh = hor >= 10 ? "" + hor : "0" + hor;
            let mm = min >= 10 ? "" + min : "0" + min;
            let ss = sec >= 10 ? "" + sec : "0" + sec;
            format = format.replace("DD", DD);
            format = format.replace("hh", hh);
            format = format.replace("mm", mm);
            format = format.replace("ss", ss);
            return format;
        }
        static isSameDay(timeStamp1, timeStamp2) {
            let date1 = new Date(timeStamp1 * 1000);
            let date2 = new Date(timeStamp2 * 1000);
            let y1 = date1.getFullYear();
            let y2 = date2.getFullYear();
            let m1 = date1.getMonth();
            let m2 = date2.getMonth();
            let d1 = date1.getDate();
            let d2 = date2.getDate();
            if (y1 == y2 && m1 == m2 && d1 == d2) {
                return true;
            }
            return false;
        }
    }

    class UIWelfareCtl extends UIBaseCtl {
        uiEventList() {
            return [
                [this.view.btnClose, Laya.Event.CLICK, this.clickBtnClose, null],
                [this.view.btnDraw, Laya.Event.CLICK, this.clickBtnDraw, null],
            ];
        }
        uiResList() {
            return [
                "res/atlas/res/ui/add_diamond.atlas"
            ];
        }
        uiView() {
            return ui.dialog.WelfareUI;
        }
        onAdapter(w, h) {
        }
        onLoad() {
        }
        onShow() {
            this.view.img.scale(0, 0);
            this.tweenAnimation();
            this.updateDraw();
            PlatformAdapter.getInstance().showInterstitial();
        }
        updateDraw() {
            let drawTime = Laya.LocalStorage.getItem('drawTime');
            let isDraw = false;
            if (drawTime) {
                console.log("11");
                isDraw = TimeUtil.isSameDay(parseInt(drawTime), Math.floor(new Date().getTime() / 1000));
            }
            if (isDraw) {
                this.view.btnDraw.disabled = true;
            }
            else {
                this.view.btnDraw.disabled = false;
            }
        }
        async tweenAnimation() {
            await TweenUtil.toAsync(this.view.img, { scaleX: 1.2, scaleY: 1.2 }, 300, null);
            await TweenUtil.toAsync(this.view.img, { scaleX: 0.8, scaleY: 0.8 }, 150, null);
            await TweenUtil.toAsync(this.view.img, { scaleX: 1, scaleY: 1 }, 150, null);
        }
        clickBtnDraw() {
            UserModel.getInstance().diamond += 5;
            Laya.LocalStorage.setItem('drawTime', Math.floor(new Date().getTime() / 1000).toString());
            this.clickBtnClose();
        }
        clickBtnClose() {
            Laya.Tween.to(this.view.content, { scaleX: 0, scaleY: 0 }, 200, null, Laya.Handler.create(this, function () {
                this.view.content.scale(1, 1);
                this.hide();
            }));
        }
    }

    class GameLoader extends Singleton {
        start() {
            this.onConfigLoaded();
        }
        onConfigLoaded() {
            this.initAppConfig();
        }
        async initAppConfig() {
            await AppConfig.init();
            UIMgr.loadBG("res/ui/comm/bg.jpg");
            this.loadUIJson();
        }
        loadUIJson() {
            Laya.loader.load("res/ui/ui.json", Laya.Handler.create(this, this.onUIJsonLoaded));
        }
        async onUIJsonLoaded() {
            Laya.Scene.setUIMap("res/ui/ui.json");
            LoadingView.progress(20);
            PlatformAdapter.getInstance().init();
            Log.l("进入登陆流程", "Main");
            PlatformAdapter.getInstance().login();
            let arr = ["res/particle/star1.png", "res/particle/star2.png", "res/particle/star3.png", "res/particle/star4.png", "res/particle/star5.png"];
            arr.push("res/ui/game_result/rect1.png");
            arr.push("res/ui/game_result/rect2.png");
            arr.push("res/ui/game_result/halo.png");
            Laya.loader.load(arr, Laya.Handler.create(this, this.onLoginCallback));
        }
        onLoginCallback() {
            Laya.loader.load("res/particle/star.part", null, null, Laya.Loader.JSON);
            ConfigManager.loadAllConfigFile(Laya.Handler.create(this, this.onTableLoaded), Laya.Handler.create(this, this.onTableLoadedProgress));
        }
        onTableLoadedProgress(p) { }
        onTableLoaded() {
            Log.l("配置表加载完毕", "Main");
            LoadingView.progress(30);
            this.preloadingUI();
        }
        preloadingUI() {
            FontUtil.registerBitMapFont("yellow", "res/font/yellow.fnt");
            FontUtil.registerBitMapFont("pink", "res/font/pink.fnt");
            UIMgr.registerUI(UIDefine.UIMainCtl, UIMainCtl);
            UIMgr.registerUI(UIDefine.UIGameCtl, UIGameCtl);
            UIMgr.registerUI(UIDefine.UIAddDiamondCtl, UIAddDiamondCtl);
            UIMgr.registerUI(UIDefine.UIGameVictoryCtl, UIGameVictoryCtl);
            UIMgr.registerUI(UIDefine.UIGameFailCtl, UIGameFailCtl);
            UIMgr.registerUI(UIDefine.UIIsRestartGameCtl, UIIsRestartGameCtl);
            UIMgr.registerUI(UIDefine.UIRankCtl, UIRankCtl);
            UIMgr.registerUI(UIDefine.UIWelfareCtl, UIWelfareCtl);
            this.ready();
        }
        preloadingUIProcess(p) {
            LoadingView.progress(30 + 70 * p);
        }
        async ready() {
            LoadingView.progress(100);
            UIMgr.show(UIDefine.UIGameCtl);
        }
    }

    class Main {
        constructor() {
            var _config = new Config();
            if (window["Laya3D"])
                Laya.init(GameConfig.width, GameConfig.height, _config);
            else
                Laya.init(GameConfig.width, GameConfig.height, Laya["WebGL"]);
            Laya["Physics"] && Laya["Physics"].enable();
            Laya["DebugPanel"] && Laya["DebugPanel"].enable();
            Laya.stage.scaleMode = GameConfig.scaleMode;
            Laya.stage.screenMode = GameConfig.screenMode;
            Laya.stage.alignV = GameConfig.alignV;
            Laya.stage.alignH = GameConfig.alignH;
            Laya.URL.exportSceneToJson = GameConfig.exportSceneToJson;
            if (GameConfig.debug || Laya.Utils.getQueryString("debug") == "true")
                Laya.enableDebugPanel();
            if (GameConfig.physicsDebug && Laya["PhysicsDebugDraw"])
                Laya["PhysicsDebugDraw"].enable();
            if (GameConfig.stat)
                Laya.Stat.show();
            Laya.alertGlobalError(true);
            Laya.ResourceVersion.enable("version.json", Laya.Handler.create(this, this.onVersionLoaded), Laya.ResourceVersion.FILENAME_VERSION);
        }
        onVersionLoaded() {
            Laya.AtlasInfoManager.enable("fileconfig.json", Laya.Handler.create(this, this.start));
        }
        start() {
            GameLoader.getInstance().start();
        }
    }
    new Main();

}());
