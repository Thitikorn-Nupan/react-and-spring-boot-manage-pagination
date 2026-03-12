import {JSX, useEffect, useState} from "react";
import {Student} from "../../models/student.ts";
import {MockDataService} from "../../services/mock-data-service.ts";

export function PaginationAComponent() {
    const mockStudentService: MockDataService = new MockDataService();
    const [students] = useState<Student[]>(mockStudentService.getStudents());
    const [studentsByPageNumber, setStudentsByPageNumber] = useState<Student[]>();
    const [totalPaginationBar, setTotalPaginationBar] = useState<number[]>([]);
    const [pagination, setPagination] = useState<number>(1);
    const [reloadPage, setReloadPage] = useState<boolean>(false);

    useEffect(() => {
        setTotalPaginationBar(getTotalPageNumberAsArray())
        // wait 0.1ml set spinner
        customSetTimeout(() => setReloadPage(true), 0)
        // wait 200ml load students by page
        customSetTimeout(() => manageStudentsByPage(pagination), 200)
    }, [pagination]) // re-render if pagination changes


    const manageStudentsByPage = (page: number): void => {
        const pageSize: number = 6
        const start: number = (page - 1) * pageSize
        let end: number = start + pageSize - 1
        if (students) {
            const studentsHolds: Student[] = students;
            const studentsByPageNumber: Student[] = []
            for (let i: number = start; i <= end; i++) {
                if (page == totalPaginationBar.length) { //
                    end = studentsHolds.length - 1
                }
                studentsByPageNumber.push(studentsHolds[i])
            }
            // set states , students and reload page
            setStudentsByPageNumber(studentsByPageNumber)
            setReloadPage(false);
        }
    }

    const customSetTimeout = (callback: () => void, time: number) : void => {
        setTimeout(() => callback() , time)
    }

    const getTotalPageNumberAsArray = (): number[] => {
        if (students!.length) {
            const totalPage: number = Math.ceil(students!.length / 6); // Math.ceil() Up (to the ceiling) if data have decimal ex, 1.1 => 2 , 1.2 => 2
            const arrayTotal: number[] = [];
            for (let i: number = 1; i <= totalPage; i++) {
                arrayTotal.push(i);
            }
            return arrayTotal;
        }
        return []

    }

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
        <div className={"container mx-auto mt-4"}>
            <div className={"text-center p-2 mb-2 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 w-full"}
                role="alert">
                <div className="flex items-center justify-center flex-wrap h-8 ">
                    <span className={"font-medium"}>Students {students?.length} Records , Page {pagination}</span>
                </div>
            </div>
            <div className="relative overflow-x-auto rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        {/* use % will be static size */}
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
                            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200" key={student.sid}>
                                <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                    {student.sid}
                                </th>
                                <td className="px-6 py-4" >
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
            {/* pagination */}
            <nav aria-label="Page navigation example">
                <ul className="flex items-center justify-end -space-x-px h-8 text-sm mt-2">
                    <li>
                        <button
                            // get current page then minus 1
                            onClick={() => setPagination((page : number) => (page > 1) ? (page - 1) : 1)}
                            className={"flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (pagination === 1 ? "cursor-not-allowed" : "cursor-pointer")}>Previous
                        </button>
                    </li>
                    {
                        totalPaginationBar.length > 0 && totalPaginationBar.map((page: number) => (
                            <li key={page}>
                                <button
                                    onClick={() => setPagination(page)}
                                    className={"cursor-pointer flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"}>
                                    {page}
                                </button>
                            </li>
                        ))
                    }
                    <li>
                        <button
                            // get current page then push 1
                            onClick={() => setPagination((page : number) => (page < totalPaginationBar.length) ? (page + 1) : totalPaginationBar.length)}
                            className={"flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (pagination === totalPaginationBar.length ? "cursor-not-allowed" : "cursor-pointer")}>Next
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}