import { AppConfig } from "../AppConfig";
import { Singleton } from "../core/common/Singleton";
import { HttpHelper } from "../core/net/HttpHelper";
import { QueryArgsUtil } from "../core/utils/QueryArgsUtil";
import { GameDispatcher } from "../event/EventDispatcher";
import { EventName } from "../event/EventName";
import { UserModel } from "../model/UserModel";



export class RequestController extends Singleton{
    private avatar:string = "";
    private uid:string = "";
    private nickname:string = "";
    constructor(){
        super();
        // this.avatar = QueryArgsUtil.get("avatar");
        // this.uid = QueryArgsUtil.get("uid");
        // if(!this.uid){
        //     this.uid = "游客";
        // }
        // this.nickname = QueryArgsUtil.get("nickname");
    }

    public isNewUser():boolean{
        if(this.uid != UserModel.getInstance().uid){
            console.log("新用户");
            UserModel.getInstance().clear();
            UserModel.getInstance().uid = this.uid;
            return true;
        }else{
            return false;
        }
    }
	public async requestUploadUserInfo(error = 0){
        let url:string = AppConfig.phpRoot + "api.php";
        let uid:string = this.uid;
        let nickname:string = this.nickname;
        let avatar:string = this.avatar;
        let [isOk, json] = await HttpHelper.postAsync(url, {cmd:10000, uid:uid,nickname:nickname,avatar:avatar});
        if(isOk){
            //console.log(json);
            //let data = JSON.parse(json);
        }else{
            error++;
            console.log("请求用户信息失败重试"+error)
            if(error < 3) await this.requestUploadUserInfo(error);
        }
    }
    /* 上传分数 */
    public async requestUploadScore(score:number = 0,level:number = 1){
        let url:string = AppConfig.phpRoot + "api.php";
        let uid:string = this.uid;
        let [isOk,json] = await HttpHelper.postAsync(url, {cmd:20002,uid:uid,score:score,lv:level});
        if(isOk){
            console.log(json);
        }
    }
    /* 请求排行榜列表 */
    public async requestRankList(){
        let url:string = AppConfig.phpRoot + "api.php";
        let uid:string = this.uid;
        let [isOk,json] = await HttpHelper.postAsync(url, {cmd:20003,uid:uid});
        if(isOk){
            let jsonData:any = json;
            console.log("排行榜",json)
            if(jsonData.code == 0){
                let data = jsonData.data;
                let dataArr:Array<any> = [];
                for(let i:number = 0; i < data.length; i++){
                    let object:any = {nickname:"",avatar:"",score:"",isSelf : true,id:1};
                    object.nickname = data[i].nickname;
                    object.avatar = data[i].avatar;
                    object.score = Number(data[i].score);
                    object.isSelf = data[i].isSelf == "1" ? true : false;
                    object.id = i + 1;
                    dataArr.push(object);
                }
                console.log(dataArr);
                GameDispatcher.getInstance().event(EventName.UPDATE_RANK_LIST,[dataArr]);
            }
        }
    }



  




    
}