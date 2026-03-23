import {useEffect, useState} from "react";
import {ResPagination} from "../../models/res-pagination.ts";
import {ReqPagination} from "../../models/req-pagination.ts";
import {Book} from "../../models/book.ts";
import axios from "axios";
import {DataTable} from "primereact/datatable";
import {Column} from "primereact/column";
import {Paginator, PaginatorPageChangeEvent} from "primereact/paginator";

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
    // ** For Vite use import.meta instead process
    const [reloadPage, setReloadPage] = useState<boolean>(false);
    // ** For Vite use import.meta instead process
    const [columnsName, setColumnsName] = useState<{field : string, header : string}[]>();
    const [first, setFirst] = useState(0);
    const [rows, setRows] = useState(6);

    useEffect(() => {
        setReloadPage(true)
        // Note , if you don't want to use setTimeout , just use async&await
        async function loadPagination() {
            await axios.post(baseURL + '/readsPagination', reqPagination) // Replace with your API URL
                .then(async (response: any) => {
                    setResPagination(response.data)
                })
                .catch(error => {
                    console.log(error)
                    throw error
                });
        }

        async function loadBookByPagination() {
            axios.post(baseURL + '/reads', reqPagination).then((response: any) => {
                setBooks(response.data)
                setColumnsNameByObject(response.data[0])
            })
                .catch(error => {
                    console.log(error)
                    throw error
                });
        }

        if (resPagination.totalPages === 0) {
            customSetTimeout(() => loadPagination().then(() => loadBookByPagination().then(() => setReloadPage(false))), 400)
            console.log('load pagination => book')
        } else {
            customSetTimeout(() => loadBookByPagination().then(() => setReloadPage(false)), 400)
            console.log('load book')
        }
    }, [reqPagination]);

    const setColumnsNameByObject = (data: Book) => {
        const objectName : string[] = Object.keys(data!);
        const columnsName : {field : string , header : string} []= []
        for (let i: number = 0; i < objectName.length; i++) {
            columnsName.push({field : objectName[i], header : objectName[i].toUpperCase() });
        }
        setColumnsName(columnsName)
    }

    const onPageChange = (event: PaginatorPageChangeEvent) => {
        // console.log(event) { "first": 6, "rows": 6, "totalPages": 3 }
        function manageDataAndPagination() {
            // setFirst & setRows has to set for ui buttons
            setFirst(event.first);
            setRows(event.rows);
            // after setReqPagination changes ,useEffect works
            setReqPagination({
                pageSize: event.rows,
                pageSelect: event.page + 1,
            })
        }
        setReloadPage(true)
        customSetTimeout( manageDataAndPagination , 500 )
    };

    const imageBodyTemplate = (data: Book)  : JSX.Element => {
        return <img src={data.image} alt={data.title} className="w-6rem border-round"/>;
    };

    const customSetTimeout = (callback: () => void, time: number): void => {
        setTimeout(() => callback(), time)
    }

    return (
        <div className={"overflow-hidden mt-4"}>
            <div className={"flex align-items-center justify-content-center mt-4"}>
                <p>{books[0]?.constructor.name} Table , {resPagination.totalData} Total Records , Page {reqPagination.pageSelect}</p>
            </div>
            <div className={"flex align-items-center justify-content-center mt-4"}>
                <DataTable value={books}
                           tableStyle={{minWidth: '60rem'}}
                           loading={reloadPage}
                           showGridlines>
                    {(columnsName && columnsName?.length > 0) && columnsName.map((column: {
                        field: string,
                        header: string
                    }, index: number) => (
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
                           totalRecords={resPagination.totalData}
                           rowsPerPageOptions={[6, 15, 25]}
                           onPageChange={onPageChange}/>
            </div>
        </div>
    )
}