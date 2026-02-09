import { Log } from "../log/Log";

export class FontUtil{
    public static registerBitMapFont(name:string, path:string):void{
        FontUtil.loadFont(name, path);
    }

    private static loadFont(name:string, path:string): void {
        var bitmapFont: Laya.BitmapFont = new Laya.BitmapFont();
        bitmapFont.loadFont(path, new Laya.Handler(this, FontUtil.onFontLoaded, [name, bitmapFont]));
    }

    private static onFontLoaded(name:string, bitmapFont: Laya.BitmapFont): void {
       Laya.Text.registerBitmapFont(name, bitmapFont);
    }
}