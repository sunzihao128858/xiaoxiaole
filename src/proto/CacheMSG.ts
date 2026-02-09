/**
 * 缓存的MSG，现在全部协议都继承该类，不过有需要的才去缓存。一般用于信息量排前20的协议
 * */
export class CacheMSG
{
	public CacheMSG()
	{
	}
	
	/**
	 * 子类实现此方法，直接read数据，无需在socket中反射
	 * */
	public parseData(data:Laya.Byte):void
	{
		
	}
	
	
	/**
	 * reset时,不能重置lastUseTime
	 * */
	public reset():void
	{
					
	}
}
