import { MathUtil } from "./MathUtil";

export class TweenUtil {
    public static async toAsync(target: any, props: any, duration: number, ease: Function = null, delay: number = 0, coverBefore: boolean = false, autoRecover: boolean = true) {
        return new Promise((resolve, reject) => {
            Laya.Tween.to(target, props, duration, ease, Laya.Handler.create(this, function () {
                resolve();
            }), delay, coverBefore, autoRecover);
        });
    }

    public static async fromAsync(target: any, props: any, duration: number, ease: Function = null, delay: number = 0, coverBefore: boolean = false, autoRecover: boolean = true) {
        return new Promise((resolve, reject) => {
            Laya.Tween.from(target, props, duration, ease, Laya.Handler.create(this, function () {
                resolve();
            }), delay, coverBefore, autoRecover);
        });
    }

    public static async delay(target:any, time:number) {
        return new Promise((resolve, reject) => {
            Laya.timer.once(time, target, ()=> resolve());
        });
    }

    public static easeJump(start, end, current, t){
        // Laya.Ease.quartOut()
        // var frac = t * this._jumps % 1.0;
        // var y = this._height * 4 * frac * (1 - frac);
        // y += this._delta.y * dt;

        // var x = this._delta.x * dt;
        // var locStartPosition = this._startPosition;
    }
}