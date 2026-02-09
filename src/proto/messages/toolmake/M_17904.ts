/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 取消匹配 */ 
export class M_17904 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17904;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
    }
}