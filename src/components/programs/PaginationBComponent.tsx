import {useEffect, useState} from "react";
import {Student} from "../../models/student.ts";
import {MockDataService} from "../../services/mock-data-service.ts";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import { SelectButton } from "primereact/selectbutton";
import {Paginator, PaginatorPageChangeEvent} from "primereact/paginator";

export function PaginationBComponent() {
    const mockStudentService: MockDataService = new MockDataService();
    const [students] = useState<Student[]>(mockStudentService.getStudents());
    const [studentsByPageNumber, setStudentsByPageNumber] = useState<Student[]>();
    const [reloadPage, setReloadPage] = useState<boolean>(false);
    const [columnsName, setColumnsName] = useState<{field : string, header : string}[]>();
    const [sizeOptions] = useState<{label : string, value : 'small'|'normal' | 'large'}[]>([
        { label: 'Small', value: 'small' },
        { label: 'Normal', value: 'normal' },
        { label: 'Large', value: 'large' }
    ]);
    const [size, setSize] = useState<'small'|'normal' | 'large'>(sizeOptions[1].value);
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(6);
    const [totalPages, setTotalPages] = useState(0);

    useEffect(() => {
        // console.log('useEffect')
        // wait 0.1ml set spinner
        customSetTimeout(() => setReloadPage(true), 0)
        // wait 200ml load students by page
        customSetTimeout(() => manageStudentsByPage(1,6), 200)
    }, []) // re-render if pagination changes


    const manageStudentsByPage = (page: number, pageSize : number): void => {
        const start: number = (page - 1) * pageSize
        // if start to end less >= last data then end is last data
        const end : number = (start + pageSize - 1 <= students.length - 1 ) ? start + pageSize - 1 : students.length - 1
        if (students) {
            const studentsHolds: Student[] = students;
            const studentsByPageNumber: Student[] = []
            for (let i: number = start; i <= end; i++) {
                studentsByPageNumber.push(studentsHolds[i])
            }
            // set states , students and reload page
            setStudentsByPageNumber(studentsByPageNumber)
            setColumnsNameByObject(studentsByPageNumber[0])
            setReloadPage(false);
            setTotalPages(students.length)
        }
    }

    const customSetTimeout = (callback: () => void, time: number) : void => {
        setTimeout(() => callback() , time)
    }

    const imageBodyTemplate = (student: Student)  : JSX.Element => {
        return <img src={student.image} alt={student.fullname} className="w-6rem border-round"/>;
    };

    const setColumnsNameByObject = (student: Student) => {
        const objectName : string[] = Object.keys(student);
        const columnsName : {field : string , header : string} []= []
        for (let i: number = 0; i < objectName.length; i++) {
           columnsName.push({field : objectName[i], header : objectName[i].toUpperCase() });
        }
       setColumnsName(columnsName)
    }

    const onPageChange = (event: PaginatorPageChangeEvent) : void => {
        // console.log(event) { "first": 6, "rows": 6, "totalPages": 3 }
        function manageDataAndPagination() {
            setFirst(event.first);
            setRows(event.rows);
            manageStudentsByPage(event.page + 1  , event.rows)
        }
        setReloadPage(true)
        // function can pass as arg without brackets
        customSetTimeout( manageDataAndPagination , 500 )
    };


    return(
        <div className={"overflow-hidden mt-4"}>
            <div className={"flex align-items-center justify-content-center"}>
                <SelectButton value={size} onChange={(e) => setSize(e.value)} options={sizeOptions}/>
            </div>
            <div className={"flex align-items-center justify-content-center mt-4"}>
                <DataTable value={studentsByPageNumber}
                           size={size ? size : 'small' }
                           tableStyle={{minWidth: '60rem'}}
                           loading={reloadPage}
                           showGridlines>
                    {(columnsName && columnsName?.length > 0) && columnsName.map((column: { field: string, header: string } , index : number) => (
                        column.header !== 'IMAGE'
                            ?
                            (<Column key={index} field={column.field} header={column.header}></Column>)
                            :
                            (<Column key={index} field={column.field} header={column.header} body={imageBodyTemplate}></Column>)
                    ))}
                </DataTable>
            </div>
            <div className={"flex align-items-center justify-content-center mt-3"}>
                <Paginator first={first}
                           rows={rows}
                           totalRecords={totalPages}
                           rowsPerPageOptions={[6, 15, 25]}
                           onPageChange={onPageChange} />
            </div>
        </div>
    )
}