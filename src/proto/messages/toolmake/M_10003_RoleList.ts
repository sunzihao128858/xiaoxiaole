/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { IToolMakeMsg } from "../../IToolMakeMsg";

/** 角色列表 */ 
export class M_10003_RoleList implements IToolMakeMsg{
    /** 角色id */ 
    public roleId:number;
    /** 角色名字 */ 
    public roleName:string;
    /** 职业 */ 
    public career:number;
    /** 性别 */ 
    public sex:number;
    /** 等级 */ 
    public lev:number;

    public constructor() {}

    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.roleId = data.readInt64();
        this.roleName = data.readUTFString();
        this.career = data.readByte();
        this.sex = data.readByte();
        this.lev = data.readInt32();
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
	   this.roleId = null;
	   this.roleName = null;
	   this.career = null;
	   this.sex = null;
	   this.lev = 0;
    }
}

