/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";
import { C_17454_List } from "./C_17454_List"

/** 测试 */ 
export class C_17454 implements IToolMakeCmd
{
	public static CMD:number = 17454;
		
    /** 数据 */ 
    public savedata:string;
    /** 排行榜 */ 
    public list:Array<C_17454_List> = new Array();

    public constructor(){}

    public packageData():CustomByte
    {
        let byteArray:CustomByte = new CustomByte();
        byteArray.endian = Laya.Byte.BIG_ENDIAN;
        byteArray.writeUTFString(this.savedata);
        byteArray.writeInt16(this.list.length);
        this.list.forEach((_o_list:C_17454_List)=>{
            let byteArray2:CustomByte;
            byteArray2 = _o_list.packageData();
            byteArray2.pos = 0;
            byteArray.writeArrayBuffer(byteArray2, 0, byteArray2.bytesAvailable);
        });
        return byteArray;
    }
}

