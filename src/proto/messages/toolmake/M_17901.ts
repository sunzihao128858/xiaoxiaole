/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 在房间里重连 */ 
export class M_17901 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17901;
    /** 0不需要， 1需要重连 */ 
    public inRoom:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.inRoom = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.inRoom = 0;
    }
}