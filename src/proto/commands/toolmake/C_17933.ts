/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 使用道具 */ 
export class C_17933 implements IToolMakeCmd
{
	public static CMD:number = 17933;
		
    /** 道具id */ 
    public id:number;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt16(this.id);
        return byteArray;
    }
}

