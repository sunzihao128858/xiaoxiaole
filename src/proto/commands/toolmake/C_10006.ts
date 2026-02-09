/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 选择角色进入游戏 */ 
export class C_10006 implements IToolMakeCmd
{
	public static CMD:number = 10006;
		
    /** 玩家id */ 
    public rid:number;
    /** 时间戳 */ 
    public time:number;
    /** ticket */ 
    public ticket:string;
    /** seqid */ 
    public seqid:string;
    /** openkey */ 
    public openkey:string;
    /** 当前登录平台 */ 
    public currentpf:string;
    /** pfkey */ 
    public pfkey:string;
    /** usersource */ 
    public usersource:string;
    /** appcustom */ 
    public appcustom:string;
    /** 是否app登录 */ 
    public isappenter:number;
    /** 设备号 */ 
    public deviceId:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt64(this.rid);
        byteArray.writeInt32(this.time);
        byteArray.writeUTFString(this.ticket);
        byteArray.writeUTFString(this.seqid);
        byteArray.writeUTFString(this.openkey);
        byteArray.writeUTFString(this.currentpf);
        byteArray.writeUTFString(this.pfkey);
        byteArray.writeUTFString(this.usersource);
        byteArray.writeUTFString(this.appcustom);
        byteArray.writeByte(this.isappenter);
        byteArray.writeUTFString(this.deviceId);
        return byteArray;
    }
}

