/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 检查名字 */ 
export class M_10009 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10009;
    /** 结果, 1-通过  0-不通过 */ 
    public res:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.res = data.readByte();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.res = 0;
    }
}