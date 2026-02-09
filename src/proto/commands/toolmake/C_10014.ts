/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 后台登录判断 */ 
export class C_10014 implements IToolMakeCmd
{
	public static CMD:number = 10014;
		
    /** 后台账号 */ 
    public id:string;
    /** 后台密码 */ 
    public password:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeUTFString(this.id);
        byteArray.writeUTFString(this.password);
        return byteArray;
    }
}

