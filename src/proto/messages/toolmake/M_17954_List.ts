/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 对战记录 */ 
export class M_17954_List implements IToolMakeMsg{
    /** 时间 */ 
    public time:number;
    /** 0输， 1赢 */ 
    public isWin:number;
    /** 分数 */ 
    public score:number;

    public constructor() {}

    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.time = data.readInt32();
        this.isWin = data.readByte();
        this.score = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
	   this.time = 0;
	   this.isWin = null;
	   this.score = 0;
    }
}

