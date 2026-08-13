import {PaginationComponent} from "../intermediary/PaginationComponent.tsx";
import {MockDataService} from "../../services/mock-data-service.ts";
import {Student} from "../../models/student.ts";
import {Employee} from "../../models/employee.ts";

export function PaginationCComponent() : JSX.Element {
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