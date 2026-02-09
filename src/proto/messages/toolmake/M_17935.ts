/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 广播道具使用 */ 
export class M_17935 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17935;
    /** 0对方， 1自己 */ 
    public isSelf:number;
    /** 道具id */ 
    public id:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isSelf = data.readByte();
        this.id = data.readInt16();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.isSelf = 0;
        this.id = 0;
    }
}