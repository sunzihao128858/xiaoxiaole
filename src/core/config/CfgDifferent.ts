import { ConfigBase } from "./ConfigBase";

export class CfgDifferent extends ConfigBase{
    public id:number = 0;
    public count: number;//不同之处的数量
    public pointList:Array<DifferentObject>;
    public parse(data: any): any {
        this.id = data.id;
        this.count = data.count;
        this.pointList = data.pointList;
        return this.id;
    }

    public configName():string{
        return "CfgDifferent";
    }
}

export class DifferentObject{
    public x:number;//x坐标
    public y:number;//y坐标
    public r:number;//半径
    public parse(obj:any):void{
        this.x = obj.x;
        this.y = obj.y;
        this.r = obj.r;
    }
}