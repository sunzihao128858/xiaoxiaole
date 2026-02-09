/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 检查名字 */ 
export class C_10008 implements IToolMakeCmd
{
	public static CMD:number = 10008;
		
    /** 名字 */ 
    public name:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeUTFString(this.name);
        return byteArray;
    }
}

