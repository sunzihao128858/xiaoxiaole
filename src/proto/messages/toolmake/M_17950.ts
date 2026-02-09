/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 游戏结束 */ 
export class M_17950 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17950;
    /** 输赢0输了， 1赢了 */ 
    public isWin:number;
    /** 分数 */ 
    public score:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isWin = data.readInt32();
        this.score = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.isWin = 0;
        this.score = 0;
    }
}