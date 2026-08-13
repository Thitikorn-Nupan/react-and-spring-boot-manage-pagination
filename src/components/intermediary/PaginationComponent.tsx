import {createContext, Dispatch, JSX, SetStateAction, useContext, useEffect, useState} from "react";

interface PaginationContext {
    pageNumber: number;
}
type DatasContext<T> = {
    datas: T[];
}
type CustomContext<T> = {
    paginationContext: PaginationContext,
    setPaginationContext : Dispatch<SetStateAction<PaginationContext>> ,
    datasContext: DatasContext<T>,
    datasByPageNumberContext: DatasContext<T>,
    totalPaginationBarContext: number[],
    reloadPageContext: boolean,
}
function createCustomCurrentContext<T>() {
    return createContext<CustomContext<T>>({
        paginationContext: {pageNumber: 1},
        setPaginationContext : () => null , // () => null *** for setup default void function
        datasContext: {datas: []},
        datasByPageNumberContext: {datas: []},
        totalPaginationBarContext: [],
        reloadPageContext: false
    })
}
const CurrentCustomContext  = createCustomCurrentContext()

export function PaginationComponent<T>({ datas } : {datas : T[]}) {
    const [datasContext] = useState<DatasContext<T>>({datas: datas});
    const [datasByPageNumberContext, setDatasByPageNumberContext] = useState<DatasContext<T>>({datas: []});
    const [totalPaginationBarContext, setTotalPaginationBarContext] = useState<number[]>([]);
    const [paginationContext, setPaginationContext] = useState<PaginationContext>({pageNumber: 1});
    const [reloadPageContext, setReloadPageContext] = useState<boolean>(false);

    const customSetTimeout = (callback: () => void, time: number): void => {
        setTimeout(() => callback(), time)
    }

    const manageDatassByPageContext = (pageNumber: number): void => {
        const pageSize: number = 6
        const start: number = (pageNumber - 1) * pageSize
        let end: number = start + pageSize - 1
        const datas : T[] = datasContext.datas
        if (datas) {
            const datasHolds: T[] = datas;
            const datasByPageNumber: T[] = []
            for (let i: number = start; i <= end; i++) {
                if (pageNumber == totalPaginationBarContext.length) { //
                    end = datasHolds.length - 1
                }
                datasByPageNumber.push(datasHolds[i])
            }
            // set states , students and reload page
            setDatasByPageNumberContext({datas: datasByPageNumber})
            setReloadPageContext(false)
        }
    }

    const getTotalPageNumberAsArrayDatasContext = (): number[] => {
        const datas  : T[] = datasContext.datas
        if (datas) {
            const totalPage: number = Math.ceil(datas.length / 6); // Math.ceil() Up (to the ceiling) if data have decimal ex, 1.1 => 2 , 1.2 => 2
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
            setTotalPaginationBarContext(getTotalPageNumberAsArrayDatasContext())
        }
        // wait 0.1ml set spinner
        customSetTimeout(() => setReloadPageContext(true), 0)
        // wait 200ml load students by page
        customSetTimeout(() => manageDatassByPageContext(paginationContext.pageNumber), 200)
    },[paginationContext])

    return (
        <CurrentCustomContext.Provider value={{
            paginationContext: paginationContext,
            setPaginationContext: setPaginationContext, // it will change by PaginationBarComponent component
            datasContext: datasContext,
            datasByPageNumberContext: datasByPageNumberContext,
            totalPaginationBarContext: totalPaginationBarContext,
            reloadPageContext: reloadPageContext
        }}>
            <div className={"container mx-auto mt-4"}>
                {/*
                   Remember inside parent as CurrentContext, if state changes parent will re-render!
                   *** Use Context concept , so i don't need to pass param between parent and child component
                */}
                <AlertComponent<T> />
                <TableComponent<T> />
                <PaginationBarComponent<T> />
            </div>
        </CurrentCustomContext.Provider>
    )
}

/**function useCurrentCustomContext<T>() {
    const context : CustomContext<unknown>  = useContext(CurrentCustomContext);
    return context as CustomContext<T>;
}*/
// when paginationContext changes this component rerender
function AlertComponent<T>() : JSX.Element {
    const currentContext : CustomContext<T> = useContext(CurrentCustomContext) as CustomContext<T>;
    const datas : T[] = currentContext.datasContext.datas
    const pageNumber : number = currentContext.paginationContext.pageNumber
    const dataName : string | undefined = datas[0]?.constructor.name
    return (
        <div
            className={"text-center p-2 mb-2 text-sm text-blue-800 rounded-lg bg-blue-50 dark:bg-gray-800 dark:text-blue-400 w-full"}
            role="alert">
            <div className="flex items-center justify-center flex-wrap h-8 ">
                <span className={"font-medium"}>{dataName} {datas.length} Records , Page {pageNumber}</span>
            </div>
        </div>
    )
}
function TableComponent<T>() : JSX.Element {
    const currentContext : CustomContext<T> = useContext(CurrentCustomContext) as CustomContext<T>;
    const datasByPageNumber : T[]  = currentContext.datasByPageNumberContext.datas
    const reloadPage : boolean = currentContext.reloadPageContext
    const dataPropsName: string[] = datasByPageNumber[0] ? Object.keys(datasByPageNumber[0]) : []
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
                    { dataPropsName.map((name : string , index : number) => (
                        <th scope="col"
                            key={index}
                            className={"w-5 h-5 px-6 py-4"}
                            style={{width: '25%'}}>
                            {reloadPage ? reloadPageComponent() : name}
                        </th>
                    ))}
                </tr>
                </thead>
                <tbody>
                {
                    (datasByPageNumber && datasByPageNumber.length > 0) && datasByPageNumber.map((data: any , index : number) => (
                        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200"
                            key={index}>
                            {
                                dataPropsName.map((name : string , index : number) => (
                                    (name === 'image')
                                    ?
                                    (<td key={index} className="px-6 py-4"> <img src={data[name]} width={40} height={40} alt={"..."}/> </td>)
                                    :
                                    (<td key={index} className="px-6 py-4">{data[name]}</td>)
                                ))
                            }
                        </tr>
                    ))
                }
                </tbody>
            </table>
        </div>
    )
}
function PaginationBarComponent<T>() : JSX.Element {
    const currentContext : CustomContext<T> = useContext(CurrentCustomContext) as CustomContext<T>;
    const pageNumber : number = currentContext.paginationContext.pageNumber
    const totalPaginationBar: number[] = currentContext.totalPaginationBarContext
    const setPaginationContext : Dispatch<SetStateAction<PaginationContext>> = currentContext.setPaginationContext // set state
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

