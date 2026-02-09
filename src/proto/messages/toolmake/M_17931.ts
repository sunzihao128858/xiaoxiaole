/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 下发每帧数据 */ 
export class M_17931 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17931;
    /** 房间状态 */ 
    public state:number;
    /** x */ 
    public posX:number;
    /** y */ 
    public posY:number;
    /** 积分 */ 
    public score:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.state = data.readInt16();
        this.posX = data.readInt16();
        this.posY = data.readInt16();
        this.score = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.state = 0;
        this.posX = 0;
        this.posY = 0;
        this.score = 0;
    }
}