import {Student} from "../models/student.ts";
import {Employee} from "../models/employee.ts";

export class MockDataService {

    private usersUrl: string[] = [
        "https://img.icons8.com/?size=100&id=23242&format=png&color=000000",
        "https://img.icons8.com/?size=100&id=108296&format=png&color=000000",
        "https://img.icons8.com/?size=100&id=23237&format=png&color=000000",
        "https://img.icons8.com/?size=100&id=23238&format=png&color=000000",
    ]

    private getRandomElement0To3() : number {
        return Math.floor(Math.random() * 3); // 0 - 3
    }

    public getStudents() : Student[] {
        const students: Student[] = [];
        for (let i: number = 0; i < 55; i++) {
            students.push(new Student(i + 1000, this.usersUrl[this.getRandomElement0To3()], "Peter " + (i + 1000), 3.5,26))
            // students.push({ sid : i+1000 , image : this.usersUrl[this.getRandomElement0To3()] , fullname :"Peter " + (i + 1000) , age : 26 })
        }
        return students
    }

    public getEmployees() : Employee[] {
        const employees: Employee[] = [];
        for (let i: number = 0; i < 25; i++) {
            // employees.push(new Employee(i + 1000, this.usersUrl[this.getRandomElement0To3()], "Peter " + (i + 1000), 26))
            employees.push({ eid : i+1000 , image : this.usersUrl[this.getRandomElement0To3()] , fullname :"Peter " + (i + 1000) , age : 26 })
        }
        return employees
    }


}