import {JSX, useEffect, useState} from "react";
import {ReqPagination} from "../../models/req-pagination.ts";
import {ResPagination} from "../../models/res-pagination.ts";
import axios from "axios";
import {Book} from "../../models/book.ts";

export function PaginationServiceApiComponent() {
    const [baseURL] = useState<string>(import.meta.env.VITE_BASE_URL);
    const [books, setBooks] = useState<Book[]>([]);
    const [reqPagination, setReqPagination] = useState<ReqPagination>({
        pageSize: 6,
        pageSelect: 1,
    });
    const [resPagination, setResPagination] = useState<ResPagination>({
        pageSize: 6,
        totalData: 0,
        totalPages: 0,
    });
    const [reloadPage, setReloadPage] = useState<boolean>(false);
    // ** For Vite use import.meta instead process

    useEffect(() => {
        setReloadPage(true)

        // Note , if you don't want to use setTimeout , just use async&await
        async function loadPagination() {
            await axios.post(baseURL + '/readsPagination', reqPagination) // Replace with your API URL
                .then(async (response: any) => {
                    // console.log(response.data)
                    setResPagination(response.data)
                    // await this.setStateByKeyAndValue('resPagination', response.data).then(() => {
                    //     this.manageBooksByPage(reqPagination)
                    // })
                })
                .catch(error => {
                    console.log(error)
                    throw error
                });
        }
        async function loadBookByPagination() {
            axios.post(baseURL + '/reads', reqPagination).then((response: any) => {
                setBooks(response.data)
            })
                .catch(error => {
                    console.log(error)
                    throw error
                });
        }

        if (resPagination.totalPages === 0) {
            // load pagination => book
            customSetTimeout(() => loadPagination().then(() => loadBookByPagination().then(() => setReloadPage(false))), 400)
            console.log('load pagination => book')
        } else {
            // load book
            customSetTimeout(() => loadBookByPagination().then(() => setReloadPage(false)), 400)
            console.log('load book')
        }

    }, [reqPagination]); // if reqPagination changes ,  useEffect rerender


    const getTotalPageNumberAsArray = (): number[] => {
        const arrayTotal: number[] = [];
        for (let i: number = 1; i <= resPagination.totalPages; i++) {
            arrayTotal.push(i);
        }
        return arrayTotal;
    }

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

    const customSetTimeout = (callback: () => void, time: number): void => {
        setTimeout(() => callback(), time)
    }

    const bookPropsName: string[] = books[0] ? Object.keys(books[0]).sort() : []

    return (
        <div className={"container mx-auto mt-4"}>
            {/* header */}
            <div
                className={"text-center p-2 mb-2 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 w-full"}
                role="alert">
                <div className="flex items-center justify-center flex-wrap h-8 ">
                    <span className={"font-medium"}>
                        Books (From API) {resPagination.totalData} Records , Page {reqPagination.pageSelect}
                    </span>
                </div>
            </div>
            {/* table */}
            <div className="relative overflow-x-auto rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400 ">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        {/* use % will be static size */}
                        {bookPropsName.map((key: string, index: number) => (
                            <th scope="col"
                                key={index}
                                className={"w-5 h-5 px-6 py-4"}
                                style={{width: '16%'}}>
                                {reloadPage ? reloadPageComponent() : key}
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {
                        (books && books.length > 0) && books.map((book: any) => (
                            <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                                key={book.bid}>
                                {bookPropsName.map((key: string, index: number) => (
                                    <td className="px-6 py-4" key={index}>
                                        {
                                            (key === 'image') ?
                                            (<img src={book[key]} width={70} height={70} alt={"..."}/>) :
                                            (book[key].length > 50 ? book[key].substring(0, 50) + '...' : book[key])
                                        }
                                    </td>
                                ))}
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
                            // onClick={() => {
                            //     if (reqPagination.pageSelect > 1) {
                            //         setReqPagination({...reqPagination , pageSelect : reqPagination.pageSelect - 1 })
                            //     }
                            // }}
                            onClick={() => (reqPagination.pageSelect > 1) ? setReqPagination({...reqPagination, pageSelect: reqPagination.pageSelect - 1}) : null}
                            className={"flex items-center justify-center px-3 h-8 ms-0 leading-tight text-gray-500 bg-white border border-e-0 border-gray-300 rounded-s-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (reqPagination.pageSelect === 1 ? "cursor-not-allowed" : "cursor-pointer")}>Previous
                        </button>
                    </li>
                    {
                        resPagination.totalPages > 0 && getTotalPageNumberAsArray().map((page: number) => (
                            <li key={page}>
                                <button
                                    onClick={() => setReqPagination({...reqPagination, pageSelect: page})}
                                    className={"cursor-pointer flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white"}>
                                    {page}
                                </button>
                            </li>
                        ))
                    }
                    <li>
                        <button
                            // get current page then push 1
                            // onClick={() => {
                            //     if (reqPagination.pageSelect < resPagination.totalPages) {
                            //         setReqPagination({...reqPagination , pageSelect : reqPagination.pageSelect + 1 })
                            //     }
                            // }}
                            onClick={() => (reqPagination.pageSelect < resPagination.totalPages) ? setReqPagination({...reqPagination, pageSelect: reqPagination.pageSelect + 1}) : null}
                            className={"flex items-center justify-center px-3 h-8 leading-tight text-gray-500 bg-white border border-gray-300 rounded-e-lg hover:bg-gray-100 hover:text-gray-700 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white " + (reqPagination.pageSelect === resPagination.totalPages ? "cursor-not-allowed" : "cursor-pointer")}>Next
                        </button>
                    </li>
                </ul>
            </nav>
        </div>
    )
}