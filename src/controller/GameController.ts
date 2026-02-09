import { Controller } from "../core/mvc/Controller";
import { HttpHelper } from "../core/net/HttpHelper";
import { EventName } from "../event/EventName";

export class GameController extends Controller{
    getDartsConfig(){
        let config = {
            "code":"0",
            "desc":"成功",
            "data":{
                "activityNo":"D200101010101",
                "balance":"5.68",
                "consumeType":1,
                "headImg":"https://c.iwangzha.com/static/images/avatar.png",
                "hitFruitsNum":4,
                "integralNum":600,
                "levelConfig":{
                    "bombNum":1,
                    "dartsHitNum":2,
                    "dartsNum":10,
                    "fruitsNum":3,
                    "gameType":1,
                    "configIndex":2,
                    "surpriseNum":1
                },
                "levelNo":10,
                "nickName":"HiTom",
                "requestId":"234564",
                "surpriseList":[
                    "2342",
                    "5434"
                ]
            }
        }
        //this.dispatcher.event(EventName.NET_GET_DARTS_CONFIG_FINISH, config)
    }
}