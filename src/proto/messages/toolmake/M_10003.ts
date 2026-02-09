/** 
* 工具生成不要直接修改 20-10-21 06:52:09;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";
import { M_10003_RoleList } from "./M_10003_RoleList"

/** 返回角色列表 */ 
export class M_10003 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 10003;
    /** 角色列表 */ 
    public roleList:Array<M_10003_RoleList> = new Array();
    public _roleListPool:Array<M_10003_RoleList> = [];

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.roleList = new Array();
        for(let i_role_list:number = data.readUint8(); i_role_list > 0; i_role_list--){
            let _o_role_list:M_10003_RoleList = this._roleListPool.pop();
			if( _o_role_list==null )
				_o_role_list = new M_10003_RoleList();
                _o_role_list.parseData(data);
                this.roleList.push(_o_role_list);
            }
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        let i:number;
        let len:number;
        len = this.roleList.length;
        for(i=0;i<len;i++)
        {
            this.roleList[i].reset();
            this._roleListPool.push(this.roleList[i]);
        }
        this.roleList = [];
    }
}