/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 排行榜 */ 
export class M_17443_List implements IToolMakeMsg{
    /** 账号 */ 
    public account:string;
    /** 积分 */ 
    public score:number;

    public constructor() {}

    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.account = data.readUTFString();
        this.score = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
	   this.account = null;
	   this.score = 0;
    }
}

