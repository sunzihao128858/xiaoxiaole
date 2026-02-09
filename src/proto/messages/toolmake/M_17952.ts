/** 
* 工具生成不要直接修改 20-10-21 08:39:33;
*/
import { CustomByte } from "../../../core/net/CustomByte";
import { CacheMSG } from "../../CacheMSG";
import { IToolMakeMsg } from "../../IToolMakeMsg";
import { M_17952_PlayerList } from "./M_17952_PlayerList"

/** 获取房间信息返回 */ 
export class M_17952 extends CacheMSG implements IToolMakeMsg {
    public static MSG:number = 17952;
    /** 0正常，1房间不存在 */ 
    public code:number;
    /** 房间号 */ 
    public roomId:number;
    /** 房间时间 */ 
    public time:number;
    /** 玩家列表 */ 
    public playerList:Array<M_17952_PlayerList> = new Array();
    public _playerListPool:Array<M_17952_PlayerList> = [];

    public constructor(){super()}
    
    /**
     *协议数据解析 
     */        
    public parseData(data:CustomByte):void
    {
        this.code = data.readInt16();
        this.roomId = data.readInt16();
        this.time = data.readInt32();
        this.playerList = new Array();
        for(let i_player_list:number = data.readUint8(); i_player_list > 0; i_player_list--){
            let _o_player_list:M_17952_PlayerList = this._playerListPool.pop();
			if( _o_player_list==null )
				_o_player_list = new M_17952_PlayerList();
                _o_player_list.parseData(data);
                this.playerList.push(_o_player_list);
            }
    }


    /**
     *协议数据重置 
     */        
    public reset():void
    {
        let i:number;
        let len:number;
        this.code = 0;
        this.roomId = 0;
        this.time = 0;
        len = this.playerList.length;
        for(i=0;i<len;i++)
        {
            this.playerList[i].reset();
            this._playerListPool.push(this.playerList[i]);
        }
        this.playerList = [];
    }
}