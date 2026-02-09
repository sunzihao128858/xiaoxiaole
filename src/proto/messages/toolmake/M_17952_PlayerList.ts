/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 玩家列表 */ 
export class M_17952_PlayerList implements IToolMakeMsg{
    /** 0对手， 1自己 */ 
    public isSelf:number;
    /** 0人, 1机器人 */ 
    public isRobot:number;
    /** 用户名 */ 
    public nickname:string;
    /** 头像 */ 
    public avatar:string;
    /** 分数 */ 
    public score:number;
    /** 位置x */ 
    public x:number;
    /** 位置y */ 
    public y:number;
    /** 车ID */ 
    public carId:number;

    public constructor() {}

    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isSelf = data.readInt32();
        this.isRobot = data.readInt32();
        this.nickname = data.readUTFString();
        this.avatar = data.readUTFString();
        this.score = data.readInt32();
        this.x = data.readInt32();
        this.y = data.readInt32();
        this.carId = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
	   this.isSelf = 0;
	   this.isRobot = 0;
	   this.nickname = null;
	   this.avatar = null;
	   this.score = 0;
	   this.x = 0;
	   this.y = 0;
	   this.carId = 0;
    }
}

