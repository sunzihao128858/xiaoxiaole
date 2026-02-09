/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 存档 */ 
export class C_17452 implements IToolMakeCmd
{
	public static CMD:number = 17452;
		
    /** 数据 */ 
    public savedata:string;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeUTFString(this.savedata);
        return byteArray;
    }
}

