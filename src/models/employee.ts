export class Employee {
    public eid : number
    public image : string
    public fullname : string
    public age : number
    constructor(eid: number, image : string,fullname: string, age: number) {
        this.eid = eid;
        this.image = image;
        this.fullname = fullname;
        this.age = age;
    }
}