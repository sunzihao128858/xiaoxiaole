/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 返回心跳包 */ 
export class M_10011 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10011;
    /** 时间 */ 
    public now:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.now = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.now = 0;
    }
}