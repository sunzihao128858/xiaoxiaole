/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 返回登录结果 */ 
export class M_10001 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10001;
    /** 0-已验证通过，玩家未创建角色 1-已验证通过，玩家已创建角色 2-登录验证失败 3-腾讯登录验证失败 4-服务器暂未开启 */ 
    public res:number;

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.res = data.readByte();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        this.res = 0;
    }
}