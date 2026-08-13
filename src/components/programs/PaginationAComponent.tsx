import {useState} from "react";
import {Student} from "../../models/student.ts";
import {MockDataService} from "../../services/mock-data-service.ts";
import {DataTable, DataTableStateEvent} from "primereact/datatable";
import {Column} from "primereact/column";
import {Card} from "primereact/card";

// Easy way
export function PaginationAComponent() : JSX.Element {
    const mockStudentService: MockDataService = new MockDataService();
    const [students] = useState<Student[]>(mockStudentService.getStudents());
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(3);
    const [reload, setReload] = useState(false);

    const imageBodyTemplate = (student: Student)  : JSX.Element => {
        return <img src={student.image} alt={student.fullname} className="w-6rem border-round"/>;
    };

    const onPageChange = (event : DataTableStateEvent) : void => {
        setReload(true);
        setTimeout(() => {
            setFirst(event.first);
            setRows(event.rows);
            setReload(false);
        },500)
    };

    const pageNumber = () : number => {
        return (first /  rows) + 1
    }

    return (
        <Card title={`Students ${students?.length} Records , Page ${pageNumber()}`} className={"w-fit mx-auto"}>
            <DataTable value={students}
                       tableStyle={{minWidth: '60rem'}}
                       paginator
                       loading={reload}
                       onPage={onPageChange}
                       first={first}
                       rows={rows}
                       rowsPerPageOptions={[3, 6, 15, 25]}>
                <Column field="sid" header="Sid"></Column>
                {/* body=< your custom component as JSX type > */}
                <Column field="image" header="Image" body={imageBodyTemplate}></Column>
                <Column field="fullname" header="Fullname"></Column>
                <Column field="age" header="Age"></Column>
            </DataTable>
        </Card>
    )
}