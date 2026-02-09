/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 开始匹配返回 */ 
export class M_17903 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17903;
    /** 0=开始匹配，1=在队里中了 */ 
    public err:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.err = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.err = 0;
    }
}