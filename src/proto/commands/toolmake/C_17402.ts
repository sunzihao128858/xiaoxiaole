/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 获取用户信息返回 */ 
export class C_17402 implements IToolMakeCmd
{
	public static CMD:number = 17402;
		
    /** 名称 */ 
    public name:string;
    /** 头像 */ 
    public avatar:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeUTFString(this.name);
        byteArray.writeUTFString(this.avatar);
        return byteArray;
    }
}

