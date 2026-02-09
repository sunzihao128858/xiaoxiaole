/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 开始匹配 */ 
export class C_17902 implements IToolMakeCmd
{
	public static CMD:number = 17902;
		
    /** 使用车的id */ 
    public carID:number;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt32(this.carID);
        return byteArray;
    }
}

