/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 匹配成功 */ 
export class M_17906 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17906;
    /** 房间号 */ 
    public roomId:number;
    /** 用户名 */ 
    public nickname:string;
    /** 头像 */ 
    public avatar:string;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.roomId = data.readInt32();
        this.nickname = data.readUTFString();
        this.avatar = data.readUTFString();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.roomId = 0;
        this.nickname = null;
        this.avatar = null;
    }
}