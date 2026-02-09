import { Singleton } from "../common/Singleton";

export class AudioManager extends Singleton{
    /**
     * 存储在本地声音有关的设置key（字段字符串）
     * IS_MUTE 是否所有都静音{boolean}
     * IS_MUTE_MUSIC 是否背景音乐静音{boolean}
     * IS_MUTE_SOUND 是否音效静音{boolean}
     * VOLUME_MUSIC 背景音乐音量大小{number}
     * VOLUME_SOUND 音效音量大小{number}
     */
    public static readonly IS_MUTE = "isMute";
    public static readonly IS_MUTE_MUSIC = "isMuteMusic";
    public static readonly IS_MUTE_SOUND = "isMuteSound";
    public static readonly VOLUME_MUSIC = "volumeMusic";
    public static readonly VOLUME_SOUND = "volumeSound";
    private _isMute:boolean = false;
    private _isMuteMusic:boolean = false;
    private _isMuteSound:boolean = false;
    private _volumeMusic:number = 1;
    private _volumeSound:number  = 1;

    private soundUrl:string = "res/sound/";
    //当前播放的背景音乐
    private _bgMusic:string = "";
    constructor() {
        super();
        this._isMute = false;
        this._isMuteMusic = false;
        this._isMuteSound = false;
        this._volumeMusic = 1;
        this._volumeSound = 1;
        this._initData();
        this.save();
    }

    /**
     * 获取初始音乐基础信息，存储在本地浏览器中
     */
    private _initData() {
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

    /**
     * 销毁一个音乐
     * @param url 音乐地址
     */
    public destroySound(url:string) {
        Laya.SoundManager.destroySound(url);
    }
    /**
     * 关闭所有音乐
     */
    public stopAll() {
        Laya.SoundManager.stopAll();
    }

    /**
     * 关闭所有音效
     */
    public stopAllSound() {
        Laya.SoundManager.stopAllSound();
    }

    /**
     * 关闭所有背景音效
     */
    public stopMusic() {
        Laya.SoundManager.stopMusic();
    }

    /**
     * 关闭单个音效
     * @param url 音乐地址
     */
    public stopSound(url:string) {
        Laya.SoundManager.stopSound(url);
    }
    /**
     * 播放音效。音效可以同时播放多个。
     * @param url 声音文件地址。
     * @param loops 循环次数,0表示无限循环。
     * @param complete 声音播放完成回调  Handler对象。
     * @param soundClass 使用哪个声音类进行播放，null表示自动选择。
     * @param startTime 声音播放起始时间。
     */
    public playSound(url:string, loops:number = 1, complete?:laya.utils.Handler,soundClass?:new () => any,startTime?:number) {
        url = this.soundUrl + url + ".mp3";
        if(Laya.Render.isConchApp){
            url = this.soundUrl + url + ".ogg";
        }
        Laya.SoundManager.playSound(url, loops, complete, soundClass,startTime);
    }

    /**
     * 播放背景音乐。背景音乐同时只能播放一个，如果在播放背景音乐时再次调用本方法，会先停止之前的背景音乐，再播放当前的背景音乐。
     * @param url 声音文件地址。
     * @param loops 循环次数,0表示无限循环。
     * @param complete 声音播放完成回调。
     * @param startTime 声音播放起始时间。
     */
    public playMusic(url:string, loops:number = 0,complete?:laya.utils.Handler,soundClass?:new () => any,startTime?:number) {
        url = this.soundUrl + url + ".mp3";
        if(Laya.Render.isConchApp){
            url = this.soundUrl + url + ".ogg";
        }
        Laya.SoundManager.playMusic(url, loops, complete, startTime);
        this._bgMusic = url;
    }

    /**
     * 获取当前的背景音乐
     */
    public get bgMusic():string {
        return this._bgMusic;
    }
    /**
     * 设置获取背景声音大小
     */
    public get volumeMusic():number {
        return this._volumeMusic;
    }
    public set volumeMusic(value) {
        this._volumeMusic = value;
        Laya.SoundManager.setMusicVolume(value);
        this.save();
    }
    
    /**
     * 设置获取音效声音大小
     */
    public get volumeSound():number {
        return this._volumeSound;
    }
    public set volumeSound(value) {
        this._volumeSound = value;
        Laya.SoundManager.setSoundVolume(value);
        this.save();
    }

    /**
     * 设置获取背景音乐是否静音
     */
    public get isMuteMusic() {
        return this._isMuteMusic;
    }
    public set isMuteMusic(value) {
        this._isMuteMusic = value;
        Laya.SoundManager.musicMuted = value;
        this.save();
    }

    /**
     * 设置获取音效音乐是否静音
     */
    public get isMuteSound() {
        return this._isMuteSound;
    }
    public set isMuteSound(value) {
        this._isMuteSound = value;
        Laya.SoundManager.soundMuted = value;
        this.save();
    }

    /**
     * 设置获取是否所有静音
     */
    public get isMute():boolean {
        return this._isMute;
    }
    public set isMute(value){
        this._isMute = value;
        Laya.SoundManager.muted = value;
        this.save();
    }

    /**
     * 保存数据到本地
     */
    public save():void {
        Laya.LocalStorage.setItem(AudioManager.IS_MUTE, this.isMute.toString());
        Laya.LocalStorage.setItem(AudioManager.IS_MUTE_MUSIC, this.isMuteMusic.toString());
        Laya.LocalStorage.setItem(AudioManager.IS_MUTE_SOUND, this.isMuteSound.toString());
        Laya.LocalStorage.setItem(AudioManager.VOLUME_MUSIC, this.volumeMusic.toString());
        Laya.LocalStorage.setItem(AudioManager.VOLUME_SOUND, this.volumeSound.toString());
    }

}


