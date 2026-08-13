import {MockDataService} from "../../services/mock-data-service.ts";
import {createContext, Dispatch, JSX, SetStateAction, useContext, useEffect, useState} from "react";
import {Student} from "../../models/student.ts";

type PaginationContext = {
    pageNumber: number;
}
type StudentsContext = {
    students: Student[];
}
type Context = {
    paginationContext: PaginationContext,
    setPaginationContext : Dispatch<SetStateAction<PaginationContext>> ,
    studentsContext: StudentsContext,
    studentsByPageNumberContext: StudentsContext,
    totalPaginationBarContext: number[],
    reloadPageContext: boolean,
}
const CurrentContext = createContext<Context>({
    paginationContext: {pageNumber: 1},
    setPaginationContext : () => null , // () => null *** for setup default void function
    studentsContext: {students: []},
    studentsByPageNumberContext: {students: []},
    totalPaginationBarContext: [],
    reloadPageContext: false
});

export function PaginationBComponent() {
    const mockStudentService: MockDataService = new MockDataService();
    const [studentsContext] = useState<StudentsContext>({students: mockStudentService.getStudents()});
    const [studentsByPageNumberContext, setStudentsByPageNumberContext] = useState<StudentsContext>({students: []});
    const [totalPaginationBarContext, setTotalPaginationBarContext] = useState<number[]>([]);
    const [paginationContext, setPaginationContext] = useState<PaginationContext>({pageNumber: 1});
    const [reloadPageContext, setReloadPageContext] = useState<boolean>(false);


    const customSetTimeout = (callback: () => void, time: number): void => {
        setTimeout(() => callback(), time)
    }

    const manageStudentsByPageContext = (pageNumber: number): void => {
        const pageSize: number = 6
        const start: number = (pageNumber - 1) * pageSize
        let end: number = start + pageSize - 1
        const students = studentsContext.students
        if (students) {
            const studentsHolds: Student[] = students;
            const studentsByPageNumber: Student[] = []
            for (let i: number = start; i <= end; i++) {
                if (pageNumber == totalPaginationBarContext.length) { //
                    end = studentsHolds.length - 1
                }
                studentsByPageNumber.push(studentsHolds[i])
            }
            // set states , students and reload page
            setStudentsByPageNumberContext({students: studentsByPageNumber})
            setReloadPageContext(false)
        }
    }

    const getTotalPageNumberAsArrayStudentsContext = (): number[] => {
        const students = studentsContext.students
        if (students) {
            const totalPage: number = Math.ceil(students.length / 6); // Math.ceil() Up (to the ceiling) if data have decimal ex, 1.1 => 2 , 1.2 => 2
            const arrayTotal: number[] = [];
            for (let i: number = 1; i <= totalPage; i++) {
                arrayTotal.push(i);
            }
            return arrayTotal;
        }
        return []
    }

    useEffect(() => {
        if (totalPaginationBarContext.length === 0) {
            setTotalPaginationBarContext(getTotalPageNumberAsArrayStudentsContext())
        }
        // wait 0.1ml set spinner
        customSetTimeout(() => setReloadPageContext(true), 0)
        // wait 200ml load students by page
        customSetTimeout(() => manageStudentsByPageContext(paginationContext.pageNumber), 200)
        console.log('render')
    }, [paginationContext]) // pagination

    return (
        <CurrentContext.Provider value={{
            paginationContext: paginationContext,
            setPaginationContext : setPaginationContext, // it will change by PaginationBarComponent component
            studentsContext: studentsContext,
            studentsByPageNumberContext: studentsByPageNumberContext,
            totalPaginationBarContext: totalPaginationBarContext,
            reloadPageContext: reloadPageContext
        }}>
            <div className={"container mx-auto mt-4"}>
                {/*
                   Remember inside parent as CurrentContext, if state changes parent will re-render!
                   *** Use Context concept , so i don't need to pass param between parent and child component
                */}
                <AlertComponent/>
                <TableComponent/>
                <PaginationBarComponent/>
            </div>
        </CurrentContext.Provider>
    )
}


// when paginationContext changes this component rerender
function AlertComponent() : JSX.Element {
    // console.log('AlertComponent render')
    const currentContext = useContext<Context>(CurrentContext);
    const students : Student[] = currentContext.studentsContext.students
    const pageNumber : number = currentContext.paginationContext.pageNumber
    return (
        <div
            className={"text-center p-2 mb-2 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 w-full"}
            role="alert">
            <div className="flex items-center justify-center flex-wrap h-8 ">
                <span className={"font-medium"}>Students {students.length} Records , Page {pageNumber}</span>
            </div>
        </div>
    )
}
/*function AlertComponent ({students} : {students: Student[]}) {
    console.log('AlertComponent render')
    const paginationContext = useContext<PaginationContext>(CurrentPaginationContext);
    return (
        <div
            className={"text-center p-2 mb-2 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 w-full"}
            role="alert">
            <div className="flex items-center justify-center flex-wrap h-8 ">
                <span className={"font-medium"}>Students {students?.length} Records , Page {paginationContext.pageNumber}</span>
            </div>
        </div>
    )
}*/
// when paginationContext changes this component rerender
function TableComponent() : JSX.Element {
    // console.log('TableComponent render')
    const currentContext = useContext<Context>(CurrentContext);
    const studentsByPageNumber : Student[] = currentContext.studentsByPageNumberContext.students
    const reloadPage : boolean = currentContext.reloadPageContext
    const reloadPageComponent = (): JSX.Element => {
        return (
            <div role="status">
                <svg aria-hidden="true"
                     className="inline w-4 h-4 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                     viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                        fill="currentColor"/>
                    <path
                        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                        fill="currentFill"/>
                </svg>
                <span className="sr-only">Loading...</span>
            </div>
        )
    }
    return (
        <div className={"relative overflow-x-auto rounded-lg"}>
            <table className={"w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 "}>
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                    {/* use % will be static size reloadPage false*/}
                    <th scope="col" className={"w-5 h-5 px-6 py-4"} style={{width: '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Id'}
                    </th>
                    <th scope="col" className={"w-5 h-5 px-6 py-4"} style={{width: '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Image'}
                    </th>
                    <th scope="col" className={"w-5 h-5 px-6 py-4 "} style={{width: '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Fullname'}
                    </th>
                    <th scope="col" className={"w-5 h-5 px-6 py-4"} style={{width: '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Age'}
                    </th>
                </tr>
                </thead>
                <tbody>
                {
                    (studentsByPageNumber && studentsByPageNumber.length > 0) && studentsByPageNumber.map((student: Student) => (
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                            key={student.sid}>
                            <th scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {student.sid}
                            </th>
                            <td className="px-6 py-4">
                                <img src={student.image} width={40} height={40} alt={"..."}/>
                            </td>
                            <td className="px-6 py-4">
                                {student.fullname}
                            </td>
                            <td className="px-6 py-4">
                                {student.age}
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>
    )
}
/*function TableComponent ({reloadPage,studentsByPageNumber} : { reloadPage : boolean, studentsByPageNumber: Student[]}) {
    console.log('TableComponent render')
    const reloadPageComponent = () : JSX.Element => {
        return (
            <div role="status" >
                <svg aria-hidden="true"
                     className="inline w-4 h-4 text-gray-200 animate-spin dark:text-gray-600 fill-blue-600"
                     viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path
                        d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z"
                        fill="currentColor"/>
                    <path
                        d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z"
                        fill="currentFill"/>
                </svg>
                <span className="sr-only">Loading...</span>
            </div>
        )
    }
    return (
        <div className={"relative overflow-x-auto rounded-lg"}>
            <table className={"w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 "}>
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                    {/!* use % will be static size *!/}
                    <th scope="col" className={"w-5 h-5 px-6 py-4" } style={{width : '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Id'}
                    </th>
                    <th scope="col" className={"w-5 h-5 px-6 py-4" } style={{width : '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Image'}
                    </th>
                    <th scope="col" className={"w-5 h-5 px-6 py-4 " } style={{width : '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Fullname'}
                    </th>
                    <th scope="col" className={"w-5 h-5 px-6 py-4" } style={{width : '25%'}}>
                        {reloadPage ? reloadPageComponent() : 'Age'}
                    </th>
                </tr>
                </thead>
                <tbody>
                {
                    (studentsByPageNumber && studentsByPageNumber.length > 0) && studentsByPageNumber.map((student: Student) => (
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                            key={student.sid}>
                            <th scope="row"
                                className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                {student.sid}
                            </th>
                            <td className="px-6 py-4">
                                <img src={student.image} width={40} height={40} alt={"..."}/>
                            </td>
                            <td className="px-6 py-4">
                                {student.fullname}
                            </td>
                            <td className="px-6 py-4">
                                {student.age}
                            </td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>
    )
}*/
// when paginationContext changes this component rerender
function PaginationBarComponent() : JSX.Element {
    // console.log('PaginationBarComponent render')
    const currentContext = useContext<Context>(CurrentContext);
    const pageNumber : number = currentContext.paginationContext.pageNumber
    const totalPaginationBar: number[] = currentContext.totalPaginationBarContext
    const setPaginationContext = currentContext.setPaginationContext
    return (
        <nav aria-label="Page navigation example">
            <ul className="flex items-center justify-end -space-x-px h-8 text-sm mt-2">
                <li>
                    <button
                        // get current page then minus 1
                        onClick={() => {
                            if (pageNumber > 1) {
                                setPaginationContext({
                                    pageNumber: pageNumber - 1
                                })
                            }
                        }}
                        className={"flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (pageNumber === 1 ? "cursor-not-allowed" : "cursor-pointer")}>Previous
                    </button>
                </li>
                {
                    totalPaginationBar.length > 0 && totalPaginationBar.map((page: number) => (
                        <li key={page}>
                            <button
                                onClick={() => setPaginationContext({pageNumber: page})}
                                className={"cursor-pointer flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"}>
                                {page}
                            </button>
                        </li>
                    ))
                }
                <li>
                    <button
                        // get current page then push 1
                        onClick={() => {
                            if (pageNumber < totalPaginationBar.length) {
                                setPaginationContext({
                                    pageNumber: pageNumber + 1
                                })
                            }
                        }}
                        className={"flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (pageNumber === totalPaginationBar.length ? "cursor-not-allowed" : "cursor-pointer")}>Next
                    </button>
                </li>
            </ul>
        </nav>
    )
}
/*function PaginationBarComponent({setPagination , totalPaginationBar } : {setPagination :  ({ pageNumber } : {pageNumber : number}) => void , totalPaginationBar : number[]}) {
    console.log('PaginationBarComponent render')
    const paginationContext = useContext(CurrentPaginationContext)
    return (
        <nav aria-label="Page navigation example">
            <ul className="flex items-center justify-end -space-x-px h-8 text-sm mt-2">
                <li>
                    <button
                        // get current page then minus 1
                        onClick={() => {
                            if (paginationContext.pageNumber > 1) {
                                setPagination({
                                    pageNumber : paginationContext.pageNumber - 1
                                })
                            }
                        }}
                        className={"flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (paginationContext.pageNumber === 1 ? "cursor-not-allowed" : "cursor-pointer")}>Previous
                    </button>
                </li>
                {
                    totalPaginationBar.length > 0 && totalPaginationBar.map((page: number) => (
                        <li key={page}>
                            <button
                                onClick={() => setPagination({pageNumber : page})}
                                className={"cursor-pointer flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"}>
                                {page}
                            </button>
                        </li>
                    ))
                }
                <li>
                    <button
                        // get current page then push 1
                        onClick={() => {
                            if (paginationContext.pageNumber < totalPaginationBar.length) {
                                setPagination({
                                    pageNumber : paginationContext.pageNumber + 1
                                })
                            }
                        }}
                        className={"flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (paginationContext.pageNumber === totalPaginationBar.length ? "cursor-not-allowed" : "cursor-pointer")}>Next
                    </button>
                </li>
            </ul>
        </nav>
    )
}*/
