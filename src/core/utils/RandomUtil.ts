export default class RandomUtil {
    /**
     * 获取一个随机整数
     * @param min 最小值
     * @param max 最大值（不包含）
     */
    public static randomInt(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min) + min);
    }
    /**
     * 获取一个随机浮点数
     * @param min 最大值
     * @param max 最小值 （包含）
     */
    public static randomFloat(min: number, max: number): number {
        return Math.random() * (max - min) + min;
    }
    /**
     * 从数组里取出几个值
     * @param arr 数组
     * @param count 要取出的数量
     * @param isAffectOriginalArr 是否影响原数组
     */
    public static randomSplitArray<T>(arr:Array<T>,count:number,isAffectOriginalArr:boolean = false):Array<T>{
        if(arr.length < count){
            return null;
        }
        if(!isAffectOriginalArr){
            arr = arr.concat([]);
        }
        let arrData:Array<T> = [];
        for(let i:number = 0; i < count; i++){
            let value:T = arr.splice(Math.floor(Math.random() * arr.length),1)[0];
            arrData.push(value);
        }
        return arrData;
    }
    /** 
     * 随机打乱数组 
     * @param isAffectOriginalArr 是否影响原数组
     */
    public static randomShuffle(arr:number[],isAffectOriginalArr:boolean = true):number[] {
        let i:number = arr.length;
        if(isAffectOriginalArr == false){
            arr = arr.concat([]);
        }
        while (i) {
            let j = Math.floor(Math.random() * i--);
            [arr[j], arr[i]] = [arr[i], arr[j]];
        }
        return arr;
    }
}