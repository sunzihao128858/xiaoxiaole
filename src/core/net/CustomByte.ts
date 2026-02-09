export class CustomByte extends Laya.Byte{
    writeInt64(num:number){
        super.writeFloat64(num);
    }

    readInt64():number{
        return this.readFloat64();
    }
}