import RandomUtil from "../../core/utils/RandomUtil";

export class FxStar extends Laya.Sprite{
    private _list:Array<Star> = [];
    private _num:number = 6;
    constructor(id:number = 1){
        super();
        for(let i = 0; i < this._num; i++){
            let st = new Star("res/particle/star" + id + ".png");
            this.addChild(st);
            this._list.push(st);
        }
    }


    public shoot(){
        for(let i = 0; i < this._num; i++){
            this._list[i].init(RandomUtil.randomInt(-600, 600), RandomUtil.randomInt(-250, -500), RandomUtil.randomInt(-300, 300));
        }
        Laya.timer.frameLoop(1, this, this.update);
    }

    private update(){
        let dt = Laya.timer.delta / 1000;
        for(let i = 0; i < this._num; i++){
            this._list[i].update(dt);
        }
    }
}

class Star extends Laya.Image{
    public vx:number = 0;
    public vy:number = 0;
    public r:number = 0;
    public t:number = 0;

    constructor(url:string){
        super(url);
        this.anchorX = 0.5;
        this.anchorY = 0.5;
        this.scale(1.4,1.4);  
    }

    init(vx:number, vy:number, r:number){
        this.x = 0;
        this.y = 0;
        this.vx = vx;
        this.vy = vy;
        this.t = 1;
        this.r = r;  
    }

    update(dt:number){
        this.x += this.vx *dt;
        this.t += dt;
        this.vy += 1000 *dt * this.t * this.t;
        this.y += this.vy *dt;
        this.rotation += this.r * dt;
    }
}