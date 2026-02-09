/* 星星粒子 */
export class StarParticle{
    private static poolList:Laya.Particle2D[] = [];
    public static createParticle(id:number):Laya.Particle2D{
        let particle:Laya.Particle2D;
        let setting:any = Laya.loader.getRes("res/particle/star.part");
        if(StarParticle.poolList.length <= 0){
            particle = new Laya.Particle2D(setting);
        }else{
            particle = StarParticle.poolList.pop();
        }
        return particle;
    }

    public static recoverParticle(particle:Laya.Particle2D){
        // particle.removeSelf();
        particle.destroy();
        //StarParticle.poolList.push(particle);
    }

}