/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 上传积分 */ 
export class C_17440 implements IToolMakeCmd
{
	public static CMD:number = 17440;
		
    /** 0=闯关模式 1=无限模式 */ 
    public type:number;
    /** 分数 */ 
    public score:number;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt32(this.type);
        byteArray.writeInt32(this.score);
        return byteArray;
    }
}

