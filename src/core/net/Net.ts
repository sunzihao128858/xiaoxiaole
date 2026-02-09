import { IToolMakeCmd } from "../../proto/IToolMakeCmd";
import { IToolMakeMsg } from "../../proto/IToolMakeMsg";
import { Log } from "../log/Log";

export class Net{
    private constructor(){}

    private static socket:Laya.Socket;
    public static MSGHEAD_LENGTH:number = 4;
	public static ip:String;                        	//ip
	public static port:number;                      	//端口
	public static isClosed:boolean = false;         	// 是否客户端主动的socket已经关闭.
	private static _cashDataArray:Array<any>;       	//【cusByteArray,cusByteArray】,存放一些从服务器收到的数据片段.
	private static _readDataFlag:boolean = false;   	//一个标志，是否当前正在读取数据.
	private static _contentLen:number;              	//临时变量，消息体长度，去除short之外的长度.
	private static _cmdArray:Map<number, any> = new Map();                //这里面存储{msgID:[callBack1,callBack2....]}
	// private static _cashBytes:CustomByteArray;      	//缓存数据.
	private static _cmdMap:Map<number, any> = new Map();              //命令配置表.
	public static lock:boolean = true;              	//是否锁定发送消息.
	private static currNum:number = 0;                 	//发包计数器.
	private static maxFrameCallBackTime:number = 10;   	//单帧之内，socket回调最多时间，单位毫秒.
	private static notiQueen:Array<any>;                //notiqueen,里面存放callVO.
	private static callVOCache:Array<any>;              //callVO对象池.
	private static delayAble:boolean = true;         	//是否开启本地消息缓存.
	private static lastCallBackTime:number = 0;     	//上一次执行callBackStep的时间戳. 
		
	private static _map;
    public static start(url:string){
        this.currNum = 0;
        this.lock = false;
        this.socket = new Laya.Socket();
        this.configureListeners();
        this.socket.connectByUrl(url);
    }

    public static close():void
	{
		this.isClosed = true;
		this.socket.close();
        Log.l("主动关闭Socket", "Net");
	}

    /**
		 * 配置socket侦听.
		 * **/
	private static configureListeners():void
	{
		this.socket.off(Laya.Event.CLOSE, this, this.closeHandler);
		this.socket.off(Laya.Event.OPEN, this, this.connectHandler);
		this.socket.off(Laya.Event.ERROR, this, this.ioErrorHandler);
		this.socket.off(Laya.Event.MESSAGE, this, this.onMessage);
		this.socket.on(Laya.Event.CLOSE, this, this.closeHandler);
		this.socket.on(Laya.Event.OPEN, this, this.connectHandler);
		this.socket.on(Laya.Event.ERROR, this, this.ioErrorHandler);
		this.socket.on(Laya.Event.MESSAGE, this, this.onMessage);
    }
    
    private static connectHandler(evt:Event):void
    {
        // console.log(evt,this.socket);
    	Log.l( `Sokcet 连接`, "Net");
    	this.isClosed = false;
    }
    
    private static closeHandler(evt):void
	{
        Log.e("Socket 断开" + evt ,"Net");
        this.isClosed = true;
	}
		

	private static ioErrorHandler(ioError:Event):void
	{
        console.log("错误", ioError)
    }

    private static onMessage(msg){
        this.socketDataHandler(msg);
    }
    
    /////////////////////////////////////////////////////////
	// 处理监听者
	/////////////////////////////////////////////////////////
	
	/**
	 * 添加SOCKET消息监听.
	 *    一条消息可以添加多个监听
	 *  @param msgID 消息ID.
	 *  @param callBack 回调处理函数.
	 * **/
	public static addMsgListener(cusMsg:any, callBack:Function, caller:any):void
	{	
		let list = this._cmdArray.get(cusMsg.MSG);
		if (list == null)
		{	
			list = new Map();
			this._cmdArray.set(cusMsg.MSG, list);
		}
		let gid = this.getHandlerGID(caller, callBack);
		let handle = list.get(gid);
		if(handle != null){
			return;
		}
		handle = Laya.Handler.create(caller, callBack);
		this._cmdMap.set(cusMsg.MSG,cusMsg);
		list.set(gid, handle);
	}
	
	/**
	 * 删除SOCKET消息监听.
	 *  @param _arg1 消息ID.
	 *  @param _arg2 回调处理函数.
	 * **/
	public static removeMsgListener(cusMsg:any, callBack:Function, caller:any):void
	{
		let list:Map<number, any> = this._cmdArray.get(cusMsg.MSG);
		if(list != null){
			let gid = this.getHandlerGID(caller, callBack);
			let handle:Laya.Handler = list.get(gid);
			if(handle){
				handle.recover();
				list.delete(gid)
			}
		}
	}
	
	private static getHandlerGID( caller: any, method: any): number {
        var cid: number = caller ? caller.$_GID || (caller.$_GID = Laya.Utils.getGID()) : 0;
        var mid: number = method.$_TID || (method.$_TID = (Laya.Timer._mid++) * 100000);
        return cid + mid;
    }
    
    /////////////////////////////////////////////////////////
	// 发送数据
	/////////////////////////////////////////////////////////
	
	/**
	 * 发送消息.
	 * **/
	public static sendCmd(csCmdID:number, cmd:IToolMakeCmd = null):void
	{
		if (this.socket.connected == false || this.lock == true)
		{
			Log.l("@还未建立连接," + csCmdID + "发送失败");
			return;
		}
		
		let byteArray:Laya.Byte;
        let dataBytes:Laya.Byte = new Laya.Byte();
		if (cmd != null)
		{
			if(cmd)
			{
                byteArray = (cmd as IToolMakeCmd).packageData();
			}
			else
			{
                //byteArray = this.packageData(cmd);
                console.log("错误")
            }
			dataBytes.writeArrayBuffer( byteArray.buffer, 0, byteArray.length);
        }
       
        (<Laya.Byte>this.socket.output).writeInt16(dataBytes.length);   //消息长度
		(<Laya.Byte>this.socket.output).writeInt16(csCmdID);            //消息头
		(<Laya.Byte>this.socket.output).writeByte(this.currNum);        //验证码
		this.currNum++;
		if(this.currNum > 127)
		{
			this.currNum = 0;
		}
        (<Laya.Byte>this.socket.output).writeArrayBuffer(dataBytes.buffer, 0, dataBytes.bytesAvailable); //消息内容
        this.socket.flush();
        Log.l(`发送 ${csCmdID} \n${JSON.stringify(cmd)}` , "Net:Msg");
	}
	
    /////////////////////////////////////////////////////////
	// 接收数据
	/////////////////////////////////////////////////////////
	
	/**
	 * socket收到数据.
	 * **/
	private static socketDataHandler(message:any=null):void
	{
		//trace("Message from server:");
		if (typeof message == "string")
		{
            Log.l("收到字符串:"+message, "Net");
		}
		else if (message instanceof ArrayBuffer)
		{
        	let byte = new Laya.Byte(message);
        	byte.endian = Laya.Byte.BIG_ENDIAN;
        	byte.pos = 0;
        	let msgLength:number = byte.readInt16();   //长度
        	let msgID:number = byte.readInt16();    //协议号
			
        	let msgBody:Laya.Byte = new Laya.Byte(byte.readArrayBuffer(msgLength));
        	// receiveData(msgID, msgBody);
			let clazz = this._cmdMap.get(msgID);
			if(clazz == null){
				Log.e(`协议 ${msgID} 未注册` , "Net");
				return;
			}
			let msg:IToolMakeMsg = new clazz;
			msg.parseData(msgBody);
			Log.l(`收到 ${msgID} \n${JSON.stringify(msg)}` , "Net:Msg");
			let handlelist = this._cmdArray.get(msgID);
			handlelist.forEach((element:Laya.Handler) => {
				element.runWith(msg);
			});
        }
	}
}



   