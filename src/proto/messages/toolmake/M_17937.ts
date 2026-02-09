/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 广播游戏信息 */ 
export class M_17937 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17937;
    /** msg */ 
    public id:string;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.id = data.readUTFString();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.id = null;
    }
}