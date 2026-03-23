import {PaginationComponent} from "../intermediary/PaginationComponent.tsx";
import {Student} from "../../models/student.ts";
import {MockDataService} from "../../services/mock-data-service.ts";
import {Employee} from "../../models/employee.ts";

export function PaginationCComponent() {
    const mockStudentService: MockDataService = new MockDataService();
    return (
        <>
            <PaginationComponent<Student> // pass generic
                datas={mockStudentService.getStudents()} />
            <PaginationComponent<Employee>
                datas={mockStudentService.getEmployees()} />
        </>
    );
}