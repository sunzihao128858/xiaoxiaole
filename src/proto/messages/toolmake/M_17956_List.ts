/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 道具列表 */ 
export class M_17956_List implements IToolMakeMsg{
    /** 道具id */ 
    public id:number;
    /** 道具数量 */ 
    public num:number;

    public constructor() {}

    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.id = data.readInt32();
        this.num = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
	   this.id = 0;
	   this.num = 0;
    }
}

