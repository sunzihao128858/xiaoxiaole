/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeCmd } from "../../IToolMakeCmd";

/** 排行榜 */ 
export class C_17454_List implements IToolMakeCmd
{
    /** 账号 */ 
    public account:string;
    /** 积分 */ 
    public score:number;

    public constructor(){}

    public packageData():CustomByte
    {
        var byteArray:CustomByte = new CustomByte();
        byteArray.writeUTFString(this.account);
        byteArray.writeInt32(this.score);
        return byteArray;
    }
}

