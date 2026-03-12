export class Employee {
    public eid : number
    public image : string
    public fullname : string
    public position : string
    public age : number
    constructor(eid: number, image : string,fullname: string,position: string, age: number) {
        this.eid = eid;
        this.image = image;
        this.fullname = fullname;
        this.position = position;
        this.age = age;
    }
}