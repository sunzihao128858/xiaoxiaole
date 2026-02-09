import { Serializable } from "../core/serializable/Serializable";


export class UserSerializable extends Serializable{
    public level:number = 1;
    public diamond:number = 0;
    public score:number = 0;
    public currentLevelScore:number = 0;
    public dataArr:number[][] = null;
    public uid:string = "";
    //虚方法返回存储key值
	public getSaveKey():string{
		return "Happy_Eliminate_Game";
	}
}