/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 创建角色 */ 
export class C_10004 implements IToolMakeCmd
{
	public static CMD:number = 10004;
		
    /** 阵营 */ 
    public realm:number;
    /** 职业 */ 
    public career:number;
    /** 性别 */ 
    public sex:number;
    /** 名字 */ 
    public name:string;
    /** source */ 
    public source:string;
    /** 注册平台号 */ 
    public regPf:string;
    /** 渠道 */ 
    public channel:string;
    /** pfkey */ 
    public pfkey:string;
    /** openkey */ 
    public openkey:string;
    /** appcustom */ 
    public appcustom:string;
    /** via */ 
    public via:string;
    /** is_market */ 
    public isMarket:number;
    /** 显示服id */ 
    public sid:number;
    /** 省份id */ 
    public provinceId:number;
    /** 玩家头像 */ 
    public headimg:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeByte(this.realm);
        byteArray.writeByte(this.career);
        byteArray.writeByte(this.sex);
        byteArray.writeUTFString(this.name);
        byteArray.writeUTFString(this.source);
        byteArray.writeUTFString(this.regPf);
        byteArray.writeUTFString(this.channel);
        byteArray.writeUTFString(this.pfkey);
        byteArray.writeUTFString(this.openkey);
        byteArray.writeUTFString(this.appcustom);
        byteArray.writeUTFString(this.via);
        byteArray.writeByte(this.isMarket);
        byteArray.writeInt32(this.sid);
        byteArray.writeInt32(this.provinceId);
        byteArray.writeUTFString(this.headimg);
        return byteArray;
    }
}

