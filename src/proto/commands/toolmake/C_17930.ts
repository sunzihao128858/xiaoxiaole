/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 每帧上传数据 */ 
export class C_17930 implements IToolMakeCmd
{
	public static CMD:number = 17930;
		
    /** 房间号 */ 
    public roomId:number;
    /** x */ 
    public posX:number;
    /** y */ 
    public posY:number;
    /** 积分 */ 
    public score:number;
    /** hp */ 
    public hp:number;

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeInt16(this.roomId);
        byteArray.writeInt16(this.posX);
        byteArray.writeInt16(this.posY);
        byteArray.writeInt32(this.score);
        byteArray.writeInt32(this.hp);
        return byteArray;
    }
}

