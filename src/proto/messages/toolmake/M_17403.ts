/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 用户信息返回 */ 
export class M_17403 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17403;
    /** 0表示失败，1表示成功 */ 
    public isSucceed:number;
    /** 失败返回错误码 */ 
    public code:string;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isSucceed = data.readByte();
        this.code = data.readUTFString();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.isSucceed = 0;
        this.code = null;
    }
}