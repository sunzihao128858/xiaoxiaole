import { ConfigBase } from "./ConfigBase";

export class CfgLevelA extends ConfigBase{
    public id:number = 0;
    public boomerangNum: number;
    public hasBoomerangNum: number;
    public fristNum: number;
    public reaBagNum: number;
    public bombNum: number;
    public rate: number;
  

    public parse(data: any): any {
        this.id = data.id;
        this.boomerangNum = data.boomerangNum;
        this.hasBoomerangNum = data.hasBoomerangNum;
        this.fristNum = data.fristNum;
        this.reaBagNum = data.reaBagNum;
        this.bombNum = data.bombNum;
        this.rate = data.rate;
        return this.id;
    }

    public configName():string{
        return "CfgLevelA";
    }
}