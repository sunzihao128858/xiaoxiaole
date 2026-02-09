/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 错误码 */ 
export class M_17499 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17499;
    /** 错误提示语 */ 
    public code:string;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.code = data.readUTFString();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.code = null;
    }
}