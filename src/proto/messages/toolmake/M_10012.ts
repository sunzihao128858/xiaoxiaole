/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 发送服务器基准时间 */ 
export class M_10012 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10012;
    /** 服务器时间 */ 
    public now:number;
    /** 开服时间 */ 
    public openTime:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.now = data.readInt32();
        this.openTime = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.now = 0;
        this.openTime = 0;
    }
}