/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 使用道具返回 */ 
export class M_17934 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17934;
    /** 0成功，1数量不足,2当前无法使用,3道具ID不存在 */ 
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