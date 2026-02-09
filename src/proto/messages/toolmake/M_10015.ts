/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 返回后台登录判断 */ 
export class M_10015 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10015;
    /** 0表示失败，1表示成功 */ 
    public isSucceed:number;
    /** 失败返回错误码 */ 
    public code:string;
    /** 权限 */ 
    public permission:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isSucceed = data.readByte();
        this.code = data.readUTFString();
        this.permission = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.isSucceed = 0;
        this.code = null;
        this.permission = 0;
    }
}