/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 登陆验证 */ 
export class C_10000 implements IToolMakeCmd
{
	public static CMD:number = 10000;
		
    /** 帐号 */ 
    public account:string;
    /** 账号Id */ 
    public uid:string;
    /** 时间戳 */ 
    public tstamp:number;
    /** ticket */ 
    public ticket:string;
    /** openkey */ 
    public openkey:string;
    /** 平台 */ 
    public pf:string;
    /** 区服id */ 
    public zoneid:number;
    /** AppCustom */ 
    public appcustom:string;
    /** via */ 
    public via:string;
    /** 是否集市用户 */ 
    public isMarket:number;
    /** 渠道id */ 
    public channel:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeUTFString(this.account);
        byteArray.writeUTFString(this.uid);
        byteArray.writeInt32(this.tstamp);
        byteArray.writeUTFString(this.ticket);
        byteArray.writeUTFString(this.openkey);
        byteArray.writeUTFString(this.pf);
        byteArray.writeInt32(this.zoneid);
        byteArray.writeUTFString(this.appcustom);
        byteArray.writeUTFString(this.via);
        byteArray.writeByte(this.isMarket);
        byteArray.writeUTFString(this.channel);
        return byteArray;
    }
}

