/** 
* 工具生成不要直接修改 20-10-21 08:39:30;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";
import { M_17443_List } from "./M_17443_List"

/** 获取排行榜返回 */ 
export class M_17443 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17443;
    /** 0表示失败，1表示成功 */ 
    public isSucceed:number;
    /** 失败返回错误码 */ 
    public code:string;
    /** 自己的积分 */ 
    public selfscore:number;
    /** 自己的排名 */ 
    public rank:number;
    /** 排行榜 */ 
    public list:Array<M_17443_List> = new Array();
    public _listPool:Array<M_17443_List> = [];

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.isSucceed = data.readByte();
        this.code = data.readUTFString();
        this.selfscore = data.readInt32();
        this.rank = data.readInt32();
        this.list = new Array();
        for(let i_list:number = data.readUint8(); i_list > 0; i_list--){
            let _o_list:M_17443_List = this._listPool.pop();
			if( _o_list==null )
				_o_list = new M_17443_List();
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
        this.isSucceed = 0;
        this.code = null;
        this.selfscore = 0;
        this.rank = 0;
        len = this.list.length;
        for(i=0;i<len;i++)
        {
            this.list[i].reset();
            this._listPool.push(this.list[i]);
        }
        this.list = [];
    }
}