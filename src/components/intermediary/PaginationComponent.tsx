import {useEffect, useState} from "react";
import {Paginator, PaginatorPageChangeEvent} from "primereact/paginator";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";

type DatasContext<T> = {
    datas: T[];
}
export function PaginationComponent<T>({ datas } : {datas : T[]}) {
    const [datasContext] = useState<DatasContext<T>>({datas: datas});
    const [datasByPageNumberContext, setDatasByPageNumberContext] = useState<DatasContext<T>>({datas: []});
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(6);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [columnsName, setColumnsName] = useState<{field : string, header : string}[]>();
    const [reloadPage, setReloadPage] = useState<boolean>(false);

    useEffect(() => {
        // wait 0.1ml set spinner
        customSetTimeout(() => setReloadPage(true), 0)
        // wait 200ml load students by page
        customSetTimeout(() => manageDatasByPage(1,6), 200)
    }, []) // re-render if pagination changes

    const manageDatasByPage = (page: number, pageSize : number): void => {
        const start: number = (page - 1) * pageSize
        // if start to end less >= last data then end is last data
        const end : number = (start + pageSize - 1 <= datas.length - 1 ) ? start + pageSize - 1 : datas.length - 1
        if (datas) {
            const datasHolds: T[] = datas;
            const datasByPageNumber: T[] = []
            for (let i: number = start; i <= end; i++) {
                datasByPageNumber.push(datasHolds[i])
            }
            // set states , students and reload page
            const datasByPage : DatasContext<T> = {
                datas: datasByPageNumber,
            }
            setDatasByPageNumberContext(datasByPage)
            setColumnsNameByObject(datasByPage.datas[0])
            setReloadPage(false);
            setTotalPages(datas.length)
        }
    }

    const customSetTimeout = (callback: () => void, time: number) : void => {
        setTimeout(() => callback() , time)
    }

    const setColumnsNameByObject = (data: T) : void => {
        const objectName : string[] = Object.keys(data!);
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
            setPage(event.page + 1);
            manageDatasByPage(event.page + 1  , event.rows)
        }
        setReloadPage(true)
        customSetTimeout( manageDataAndPagination , 500 )
    };

    return (
        <div className={"overflow-hidden mt-4"}>
            <div className={"flex align-items-center justify-content-center mt-4"}>
                <p>{datasContext.datas[0]?.constructor.name} Table , {datas.length} Total Records , Page {page}</p>
            </div>
            <div className={"flex align-items-center justify-content-center mt-4"}>
                <DataTable value={datasByPageNumberContext.datas as []}
                           tableStyle={{minWidth: '60rem'}}
                           loading={reloadPage}
                           showGridlines>
                    {(columnsName && columnsName?.length > 0) && columnsName.map((column: {
                        field: string,
                        header: string
                    }, index: number) => (
                        (<Column key={index} field={column.field} header={column.header}></Column>)
                    ))}
                </DataTable>
            </div>
            <div className={"flex align-items-center justify-content-center mt-3"}>
                <Paginator first={first}
                           rows={rows}
                           totalRecords={totalPages}
                           rowsPerPageOptions={[6, 15, 25]}
                           onPageChange={onPageChange}/>
            </div>
        </div>
    )
}