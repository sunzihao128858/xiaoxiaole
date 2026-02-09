/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 获取排行榜 */ 
export class C_17442 implements IToolMakeCmd
{
	public static CMD:number = 17442;
		
    /** 0=闯关模式 1=无限模式, 2=对战模式 */ 
    public type:number;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt32(this.type);
        return byteArray;
    }
}

