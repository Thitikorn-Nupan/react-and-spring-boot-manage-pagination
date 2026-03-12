export class Student {
    public sid : number
    public image : string
    public fullname : string
    public grade : number
    public age : number
    constructor(sid: number, image : string,fullname: string, grade: number, age: number) {
        this.sid = sid;
        this.image = image;
        this.fullname = fullname;
        this.grade = grade;
        this.age = age;
    }
}