export default class GooglePlay extends Laya.Script{




    static Test1(): void{
        console.log("--GooglePlay-androidCallJSTest1--");

      

    }


}

if (Laya.Browser.window) {
    Laya.Browser.window.GooglePlay = GooglePlay;
}