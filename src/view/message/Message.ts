import { LayerMgr } from "../../core/ui/LayerMgr";
import { MessageItem } from "./MessageItem";

export class Message{
	private static messageItemArr:Array<MessageItem> = [];	//存放MessageItem对象

	//time-缓动时间
	public static show(wordStr:string,fontColor:string = "#ffffff",time:number = 2000,fontSize:number = 30, fontFamily:string = "SimHei",isBold:boolean = false):void{
		let messageItem:MessageItem = null;
		//messageItemArr对象池有就拿,没有就新建一个
		if(Message.messageItemArr.length <= 0){
			messageItem = new MessageItem();
		}else{
			messageItem = this.messageItemArr.shift();
		}
		//设置飘字的wordStr文字-fontColor字体颜色-fontSize-字体大小-fontFamliy-字体-isBold-是否加粗
		messageItem.updateUI(wordStr,fontColor,fontSize,fontFamily,isBold);
		//添加到提示层
		LayerMgr.getLayer(LayerMgr.LAYER_TIPS).addChild(messageItem);
		//设置位置
		messageItem.pos(Laya.stage.width/2,Laya.stage.height/2 + 100);
		//缓动
		Laya.Tween.to(messageItem,{y:Laya.stage.height/2 - 100,alpha:0.6},time,null,new Laya.Handler(this,function():void{
			//缓动结束,从显示列表删除
			messageItem.remove();
			Message.returnToMessageItemPool(messageItem);
		}))
	}

	//移入对象池
	public static returnToMessageItemPool(item:MessageItem):void{
		this.messageItemArr.push(item);
	}
}