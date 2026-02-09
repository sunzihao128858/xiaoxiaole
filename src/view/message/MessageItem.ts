

export class MessageItem extends Laya.Sprite{
    private fontSize:number ;//字体大小
    private fontFamily:string;//字体
    private fontColor:string;//字体颜色
    private isBold:boolean;//是否加粗
    private txt:Laya.Text;//文本
    private wordStr:string;//文字内容
    private bgImg:Laya.Image;//背景
   
    constructor(){
        super();
    }

    //更新
    public updateUI(wordStr:string,fontColor:string,fontSize:number = 30, fontFamily:string = "SimHei",isBold:boolean = false):void{
        this.wordStr = wordStr;
        this.fontColor = fontColor;
        this.fontSize = fontSize;
        this.fontFamily = fontFamily;
        this.isBold = isBold;
        if(this.bgImg == null){
            this.bgImg = new Laya.Image("res/ui/comm/tipBg.png");
            this.bgImg.sizeGrid = "14,44,19,45";
            this.bgImg.anchorX = 0.5;
            this.bgImg.anchorY = 0.5;
        }
        this.addChild(this.bgImg);
        if(this.txt == null){
            this.txt = new Laya.Text();
        }
        this.txt.wordWrap = false;
        this.txt.text = this.wordStr;
        this.txt.fontSize = this.fontSize;
        this.txt.color = fontColor;
        this.txt.align = "center";
        //文本宽度大于620换行
        if(this.txt.textWidth > 620){
            this.txt.width = 620;
            this.txt.wordWrap = true;
        }
        this.txt.width = this.txt.textWidth;
        this.bgImg.width = this.txt.textWidth + 80;
        if(this.bgImg.width > 680){
            this.bgImg.width = 680;
        }
        this.txt.height = this.txt.height;
        this.bgImg.height = this.txt.textHeight + 50;
        this.bgImg.addChild(this.txt);
        this.txt.pos((this.bgImg.width - this.txt.textWidth)/2,(this.bgImg.height - this.txt.textHeight)/2);
    }

    //从显示列表移除
    public remove():void{
        this.removeSelf();
        this.reset();
    }
    
   
    //重置
    private reset():void{
        this.alpha = 1;
    }




}