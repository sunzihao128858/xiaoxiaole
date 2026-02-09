/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 返回创建角色结果 */ 
export class M_10005 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10005;
    /** 0-失败 1-成功 */ 
    public res:number;
    /** 玩家id,失败返回0 */ 
    public id:number;
    /** 错误信息 */ 
    public msq:string;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.res = data.readByte();
        this.id = data.readInt64();
        this.msq = data.readUTFString();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.res = 0;
        this.id = 0;
        this.msq = null;
    }
}