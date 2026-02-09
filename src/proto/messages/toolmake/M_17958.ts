/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 增加道具数量返回 */ 
export class M_17958 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17958;
    /** 0成功 */ 
    public code:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.code = data.readInt16();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.code = 0;
    }
}