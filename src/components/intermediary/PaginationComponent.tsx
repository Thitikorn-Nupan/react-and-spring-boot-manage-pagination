import {Component} from "react";
import tableStyle from "../../styles/tableStyle.module.css";

type Props<T> = {
    datas: T[] | null,
    dataHaderName : string,
    dataIdName : string,
}
type State<T> = {
    dataId: number | null,
    totalPageNumber: number | null,
    pageSelect: number | null,
    datasByPageNumber: T[] | null,
    datas: T [] | null,
    reloadPage: boolean
}

export class PaginationComponent extends Component<Props<any>, State<any>> {

    constructor(props: Props<any>) {
        super(props);
        this.state = {
            dataId: -1,
            totalPageNumber: -1,
            pageSelect: -1,
            datasByPageNumber: [],
            datas: props.datas,
            reloadPage: false
        }
    }

    componentDidMount(): void {
        if (this.props && this.state.datas) {
            const page: number = 1
            this.setState({
                totalPageNumber: this.state.datas.length,
                pageSelect: page,
                datasByPageNumber: [],
                reloadPage: true
            })
            this.manageDatasByPage(page)
        }
    }

    private getTotalPageNumberAsArray(): number[] {
        const totalPage: number = Math.ceil(this.state.totalPageNumber! / 6);
        const arrayTotal: number[] = [];
        for (let i: number = 1; i <= totalPage; i++) {
            arrayTotal.push(i);
        }
        return arrayTotal;
    }

    private manageDatasByPage(page: number): void {
        setTimeout(() => {
            const pageSize: number = 6
            const start: number = (page - 1) * pageSize
            let end: number = start + pageSize - 1
            if (this.state.datas) {
                const datasHolds: any[] = this.state.datas;
                const datasByPageNumber: any[] = []
                for (let i: number = start; i <= end; i++) {
                    if (page == this.getTotalPageNumberAsArray().length) {
                        end = datasHolds.length - 1
                    }
                    datasByPageNumber.push(datasHolds[i])
                }
                this.setState({
                    datasByPageNumber: datasByPageNumber,
                    reloadPage: false
                })
            }
        }, 500)
    }

    // Components # Header
    private headerTable() : JSX.Element {
        return (<h5 className="alert alert-primary">{this.props.dataHaderName} {this.state.datas?.length} Records</h5>)
    }

    // # Table
    private table(): JSX.Element  {

        const specifyNumberFormat = (value: number) : string => {
            return new Intl.NumberFormat('en-US', {maximumFractionDigits: 2}).format(value)
        }

        const handleStudentId = (value: number) : void => {
            this.setState({dataId: value}) // selectedIndex holds id for condition it's real time
        }

        const getPropsName = () : string[] => {
            return Object.keys(this.state.datas![0])
        }

        return (
            <table className="table mt-3">
                <thead className="table-dark">
                <tr className={tableStyle.upperCase}>
                    {
                        getPropsName().map((key: string) => (
                            <th>{key}</th>
                        ))
                    }
                </tr>
                </thead>
                <tbody>
                {
                    this.state.datasByPageNumber?.map((data: any) => (
                        <tr className={tableStyle.cursorPointer + " " + (this.state.dataId === data[this.props.dataIdName] ? "table-dark" : "")}
                            key={data[this.props.dataIdName]}
                            onClick={() => handleStudentId(data[this.props.dataIdName])}>
                            <td>{specifyNumberFormat(data[this.props.dataIdName])}</td>
                            <td><img src={data.image} width={40} height={40} alt={"..."}/></td>
                            <td>{data.fullname}</td>
                            <td>{data.age}</td>
                        </tr>
                    ))
                }
                </tbody>
            </table>
        )
    }

    // # Pagination
    private paginationTable() : JSX.Element {

        const setPageNumberSelect = (page: number) => {
            this.setState({pageSelect: page, reloadPage: true})
            this.manageDatasByPage(page)
        }

        const onUpdatePagePagination = (condition: 'P' | 'N') : void => {
            let pageSelect: number | null = this.state.pageSelect
            if (pageSelect) {
                if (condition == 'P') {
                    pageSelect -= 1
                } else {
                    pageSelect += 1
                }
                setPageNumberSelect(pageSelect)
            }
        }

        return (
            <nav aria-label="Page navigation example">
                <ul className="pagination justify-content-end">
                    <li className={(this.state.pageSelect === 1 ? tableStyle.cursorNotAllowed : tableStyle.cursorPointer) + "  page-item " + (this.state.pageSelect === 1 ? "disabled" : "active")}>
                        <a className="page-link" onClick={() => onUpdatePagePagination('P')}>Previous</a>
                    </li>
                    {
                        (this.state.totalPageNumber && this.state.totalPageNumber > 0) && // if true then do after &&
                        this.getTotalPageNumberAsArray().map((pageNumber: number) => (
                            <li className={tableStyle.cursorPointer + " page-item " + (this.state.pageSelect === pageNumber ? "active" : "")}
                                key={pageNumber}>
                                <a className="page-link"
                                   onClick={() => setPageNumberSelect(pageNumber)}>{pageNumber}</a>
                            </li>
                        ))
                    }
                    <li className={(this.state.pageSelect == this.getTotalPageNumberAsArray().length ? tableStyle.cursorNotAllowed : tableStyle.cursorPointer) +" page-item " + (this.state.pageSelect == this.getTotalPageNumberAsArray().length ? "disabled" : "active")}>
                        <a className="page-link" onClick={() => onUpdatePagePagination('N')}>Next</a>
                    </li>
                </ul>
            </nav>
        )
    }

    // # Spinner
    private loaderTable() : JSX.Element {
        return (
            <div className="modal d-block bg-dark bg-opacity-50" id="staticBackdrop"
                 data-bs-backdrop="static"
                 data-bs-keyboard="false" tabIndex={-1} aria-labelledby="staticBackdropLabel"
                 aria-hidden="true">
                <div className="modal-dialog" style={{marginTop: "250px"}}>
                    <div
                        className="d-flex justify-content-center m-auto"> {/*style="height: 1240px; padding-top: 600px"*/}
                        <div className="spinner-border" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    render()  : JSX.Element {
        return (
            <div className="container w-75 mt-4">
                {this.headerTable()}
                {this.state.reloadPage && this.loaderTable()}
                {this.table()}
                {this.paginationTable()}
            </div>
        );
    }

}