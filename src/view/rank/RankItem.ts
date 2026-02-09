import { StringUtil } from "../../core/utils/StringUtil";
import { ui } from "../../ui/layaMaxUI";

export class RankItem extends ui.view.RankItemUI{
    public set dataSource(data:any){
        if(data){
            if(data.id <= 3){
                this.rank.skin = "res/ui/rank/rank" + data.id + ".png";
                this.rank.visible = true;
                this.txtRank.visible = false;
            }else{
                this.rank.visible = false;
                this.txtRank.visible = true;
                this.txtRank.text = data.id + "";
            }
            this.txtName.text = StringUtil.stringCut(8,data.nickname) ;
            this.avatar.skin = data.avatar;
            this.txtScore.text = StringUtil.numformat(data.score);
        }
    }
}