/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 获取用户信息返回 */ 
export class M_17401 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17401;
    /** 0表示失败，1表示成功 */ 
    public isSucceed:number;
    /** 失败返回错误码 */ 
    public code:string;
    /** 积分 */ 
    public score:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isSucceed = data.readByte();
        this.code = data.readUTFString();
        this.score = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.isSucceed = 0;
        this.code = null;
        this.score = 0;
    }
}