/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";
import { M_17956_List } from "./M_17956_List"

/** 获取道具数量返回 */ 
export class M_17956 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17956;
    /** 道具列表 */ 
    public list:Array<M_17956_List> = new Array();
    public _listPool:Array<M_17956_List> = [];

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.list = new Array();
        for(let i_list:number = data.readUint8(); i_list > 0; i_list--){
            let _o_list:M_17956_List = this._listPool.pop();
			if( _o_list==null )
				_o_list = new M_17956_List();
                _o_list.parseData(data);
                this.list.push(_o_list);
            }
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        let i:number;
        let len:number;
        len = this.list.length;
        for(i=0;i<len;i++)
        {
            this.list[i].reset();
            this._listPool.push(this.list[i]);
        }
        this.list = [];
    }
}