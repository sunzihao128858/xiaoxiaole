/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 登录相关错误信息 */ 
export class M_10099 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10099;
    /** 信息 */ 
    public msq:string;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.msq = data.readUTFString();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.msq = null;
    }
}