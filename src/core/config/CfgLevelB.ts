import { ConfigBase } from "./ConfigBase";

export class CfgLevelB extends ConfigBase{
    public id:number = 0;
    public boomerangNum: number;
    public hasBoomerangNum: number;
    public rate: number;
  

    public parse(data: any): any {
        this.id = data.id;
        this.boomerangNum = data.boomerangNum;
        this.hasBoomerangNum = data.hasBoomerangNum;
        this.rate = data.rate;
        return this.id;
    }

    public configName():string{
        return "CfgLevelB";
    }
}