export class StringUtil {
    constructor(){

    }

    /* 
	@param str 需要截断的字符串
    @param maxChars 保留的汉字长度
    @param suffix 添加的后缀 （注意，如果后缀不为null或者'' ，则要占用一个汉字的位置 
    */
	public static  stringCut( maxChars:number,str:string, suffix:string="..." ):string{
        if(str == ""){
            return str;
        }
        let toCodePoint:Function = function(unicodeSurrogates):Array<any> {
            let r:Array<any> = [], c:number = 0, p:number = 0, i:number = 0;
            while (i < unicodeSurrogates.length) {
                let pos:number = i;
                c = unicodeSurrogates.charCodeAt(i++);//返回位置的字符的 Unicode 编码 
                if (c == 0xfe0f) {
                    continue;
                }
                if (p) {
                    let value:number = (0x10000 + ((p - 0xD800) << 10) + (c - 0xDC00));
                    r.push({
                        v: value,
                        pos: pos
                    }); //计算4字节的unicode
                   	p = 0;
                } else if (0xD800 <= c && c <= 0xDBFF) {
                    p = c; //如果unicode编码在oxD800-0xDBff之间，则需要与后一个字符放在一起
                } else {
                    	r.push({
                        	v: c,
                        	pos: pos
                    	}); //如果是2字节，直接将码点转为对应的十六进制形式
                	}
            	}
            	return r;
        	}
        	maxChars *= 2;
        	let codeArr:Array<any> = toCodePoint(str);
        	let numChar:number = 0;
        	let index:number = 0;
        	for (let i:number = 0; i < codeArr.length; ++i) {
            	let code:number = codeArr[i].v;
            	let add:number = 1;
            	if (code >= 128) {
                	add = 2;
            	}
            	//如果超过了限制，则按上一个为准
            	if (numChar + add > maxChars){
             	break;
            	}
            	index = i;
            	//累加
            	numChar += add;
        	}
        	if(codeArr.length - 1 == index){
            	return str;
        	}
        	let more:number = suffix? 1:0;
        	return str.substring(0, codeArr[index - more].pos + 1) + suffix;
	}
	
	public static numformat(value:number):string{	
		if(value > 1000000000000000){		
			return (value/1000000000000000).toFixed(1) + "a";
		}
        //t
		if(value > 1000000000000){
			return (value/1000000000000).toFixed(1) + "T";
		}
		//b
		if(value > 1000000000){
			return (value/1000000000).toFixed(1) + "B";
		}
		//m
		if(value > 10000000){
			return (value/1000000).toFixed(1) + "M";
		}
		//k
		if(value > 100000){
			return (value/1000).toFixed(1) + "K";
		}
		return value + "";
	}
	
	//获取段位 level关卡数
	public static getDan(level:number):string{
		let arr1:Array<number> = [5 * 45,10 *  45,15 * 45,20 * 45,25 * 45 ,30 * 45,35 * 45,40 * 45] ;
        let arr2:Array<string> = ["一","二","三","四","五"];
        let arrDan:Array<string> = ["青铜","白银","黄金","铂金","钻石","大师","宗师","王者"];
        let str:string = "";
        let num:number = 0;
        for(let i:number = 0; i < 8; i++){
            if(level <= arr1[i]){
                str = arrDan[i];
                if(i == 0){
                    num = level;
                }else{
                    num = level - arr1[i - 1];
                }
                break;
            }
        }
		num = Math.ceil(num / 45);
		return str + arr2[num - 1]
	}


}