import {Component} from "react";
import {Book} from "../../models/book.ts";
import {ReqPagination} from "../../models/req-pagination.ts";
import {ResPagination} from "../../models/res-pagination.ts";
import axios from 'axios';
import tableStyle from "../../styles/tableStyle.module.css";

type Props = {}
type State = {
    books: Book [] | null,
    reqPagination: ReqPagination,
    resPagination: ResPagination,
    reloadPage: boolean
}

export class PaginationServiceApiComponent extends Component<Props, State> {

    private readonly baseUrl: string | undefined = process.env.BASE_URL;

    constructor(props: any) {
        super(props);
        this.state = {
            books: [],
            reqPagination: {
                pageSize: 6,
                pageSelect: 1,
            },
            resPagination: {
                pageSize: 6,
                totalData: 0,
                totalPages: 0,
            },
            reloadPage: false
        };
    }

    async componentDidMount() : Promise<void> {
        // Note , if you don't want to use setTimeout , just use async&await
        await axios.post(this.baseUrl + '/readsPagination', this.state.reqPagination) // Replace with your API URL
            .then(async (response: any) => {
                await this.setStateByKeyAndValue('resPagination', response.data).then(() => {
                    this.manageBooksByPage(this.state.reqPagination)
                })
            })
            .catch(error => {
                console.log(error)
                throw error
            });
    }

    protected async onUpdatePagePagination(condition: 'P' | 'N'): Promise<void> {
        let pageSelect: number | null = this.state.reqPagination.pageSelect
        if (condition == 'P') {
            pageSelect -= 1
        } else {
            pageSelect += 1
        }
        await this.setPageNumberSelect(pageSelect)
    }

    private manageBooksByPage(reqPagination: ReqPagination) : void  {
       axios.post(this.baseUrl + '/reads', reqPagination) // Replace with your API URL
            .then((response : any) => {
                // Handle successful response and update state
                this.setState({books: response.data})
            })
            .catch(error => {
                console.log(error)
                throw error
            });
    }

    private async setPageNumberSelect(page: number): Promise<void> {
        const reqPagination: ReqPagination = {pageSize: 6, pageSelect: page}
        await this.setStateByKeyAndValue('reqPagination',reqPagination).then(() => {
            this.manageBooksByPage(this.state.reqPagination)
        })
    }

    private async setStateByKeyAndValue(key: string, value: any) : Promise<void> {
        this.setState({
            ...this.state, // start on this.state
            [key]: value
        })
    }

    private getTotalPageNumberAsArray(): number[] {
        let arrayTotal: number[] = [];
        for (let i: number = 1; i <= this.state.resPagination.totalPages; i++) {
            arrayTotal.push(i);
        }
        return arrayTotal;
    }

    render()  : JSX.Element {
        return (
            <div className="container w-75 m-auto mt-4">
                <h5 className="alert alert-primary">Books (From API) {this.state.resPagination.totalData} Records</h5>
                <div className="row row-cols-1 row-cols-sm-3 g-3">
                    {
                        (this.state.books && this.state.books?.length > 0)
                        &&
                        this.state.books.map((book: Book) => (
                            <div className="col" key={book.bid}>
                                <div className="card h-100">
                                    <img src={book.image} className="card-img-top w-100" alt="..."/>
                                    <div className="card-body">
                                        <h5 className="card-title">ID {book.bid}</h5>
                                        <p className="card-text">
                                            Title : {book.title}
                                            <br/>
                                            Description
                                            : {(book.description.length > 25) ? book.description.substring(0, 20) + '...' : book.description}
                                            <br/>
                                            Price : {book.price}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-end mt-4">
                        <li className={(this.state.reqPagination.pageSelect === 1 ? tableStyle.cursorNotAllowed : tableStyle.cursorPointer) + "  page-item " + (this.state.reqPagination.pageSelect === 1 ? "disabled" : "active")}>
                            <a className="page-link" onClick={() => this.onUpdatePagePagination('P')}>Previous</a>
                        </li>
                        {
                            (this.state.resPagination.totalPages && this.state.resPagination.totalPages > 0) && // if true then do after &&
                            this.getTotalPageNumberAsArray().map((pageNumber: number) => (
                                <li className={tableStyle.cursorPointer + " page-item " + (this.state.reqPagination.pageSelect === pageNumber ? "active" : "")}
                                    key={pageNumber}>
                                    <a className="page-link"
                                       onClick={() => this.setPageNumberSelect(pageNumber)}>{pageNumber}</a>
                                </li>
                            ))
                        }
                        <li className={(this.state.reqPagination.pageSelect == this.getTotalPageNumberAsArray().length ? tableStyle.cursorNotAllowed : tableStyle.cursorPointer) + " page-item " + (this.state.reqPagination.pageSelect == this.getTotalPageNumberAsArray().length ? "disabled" : "active")}>
                            <a className="page-link" onClick={() => this.onUpdatePagePagination('N')}>Next</a>
                        </li>
                    </ul>
                </nav>
            </div>
        );
    }
}