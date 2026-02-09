/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 测试 */ 
export class M_10098 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10098;
    /** 测试64位 */ 
    public number:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.number = data.readInt64();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.number = 0;
    }
}