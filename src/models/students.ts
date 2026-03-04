export class Student {
    public sid : number
    public image : string
    public fullname : string
    public age : number
    constructor(sid: number, image : string,fullname: string, age: number) {
        this.sid = sid;
        this.image = image;
        this.fullname = fullname;
        this.age = age;
    }
}