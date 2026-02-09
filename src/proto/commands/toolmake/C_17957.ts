/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 增加道具数量 */ 
export class C_17957 implements IToolMakeCmd
{
	public static CMD:number = 17957;
		
    /** 道具id */ 
    public id:number;
    /** 数量 */ 
    public number:number;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt32(this.id);
        byteArray.writeInt32(this.number);
        return byteArray;
    }
}

