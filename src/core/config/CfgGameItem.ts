import { ConfigBase } from "./ConfigBase";

export class CfgGameItem extends ConfigBase{
    public id:number = 0;
    public name: string;
    public skin: string;
    public anchorX: number;
    public anchorY: number;
    public scale:number;
    public checkAngle: number;
    public checkWidth: number;
  

    public parse(data: any): any {
        this.id = data.id;
        this.name = data.name;
        this.skin = data.skin;
        this.anchorX = data.anchorX;
        this.anchorY = data.anchorY;
        this.scale = data.scale;
        this.checkAngle = data.checkAngle;
        this.checkWidth = data.checkWidth;
        return this.id;
    }

    public configName():string{
        return "CfgGameItem";
    }
}