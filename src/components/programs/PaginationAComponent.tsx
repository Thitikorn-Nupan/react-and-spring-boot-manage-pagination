import {Component} from "react";
import {Student} from "../../models/students.ts";
import tableStyle from "../../styles/tableStyle.module.css"

type Props = {
    students: Student[] | null
}
type State = {
    studentId: number | null,
    totalPageNumber: number | null,
    pageSelect: number | null,
    studentsByPageNumber: Student[] | null,
    students: Student [] | null,
    reloadPage: boolean
}

export class PaginationAComponent extends Component<Props, State> {

    constructor(props: Props) {
        super(props);
        this.state = {
            studentId: -1,
            totalPageNumber: -1,
            pageSelect: -1,
            studentsByPageNumber: [],
            students: props.students,
            reloadPage: false
        }
    }

    componentDidMount() : void {
        if (this.props && this.state.students) {
            const page: number = 1
            this.setState({
                totalPageNumber: this.state.students.length,
                pageSelect: page,
                studentsByPageNumber: [],
                reloadPage: true
            })
            this.manageStudentsByPage(page)
        }
    }

    private specifyNumberFormat(value: number) : string {
        return new Intl.NumberFormat('en-US', {maximumFractionDigits: 2}).format(value)
    }

    private handleStudentId(student: Student) : void {
        this.setState({studentId: student.sid}) // selectedIndex holds id for condition it's real time
    }

    private getTotalPageNumberAsArray(): number[] {
        // Math.ceil() Up (to the ceiling) if data have decimal ex, 1.1 => 2 , 1.2 => 2
        let totalPage: number = Math.ceil(this.state.totalPageNumber! / 6);
        let arrayTotal: number[] = [];
        for (let i: number = 1; i <= totalPage; i++) {
            arrayTotal.push(i);
        }
        return arrayTotal;
    }

    private setPageNumberSelect(page: number): void {
        this.setState({pageSelect: page, reloadPage: true}) // selectedIndex holds id for condition it's real time
        this.manageStudentsByPage(page)
    }

    private onUpdatePagePagination(condition: 'P' | 'N'): void {
        let pageSelect: number | null = this.state.pageSelect
        if (pageSelect) {
            if (condition == 'P') {
                pageSelect -= 1
            } else {
                pageSelect += 1
            }
            this.setPageNumberSelect(pageSelect)
        }
    }

    // Auto Way With Algorithm
    private manageStudentsByPage(page: number): void {
        setTimeout(() => {
            const pageSize: number = 6
            let start: number = (page - 1) * pageSize
            let end: number = start + pageSize - 1
            if (this.state.students) {
                let studentsHolds: Student[] = this.state.students;
                let studentsByPageNumber: Student[] = []
                for (let i: number = start; i <= end; i++) {
                    if (page == this.getTotalPageNumberAsArray().length) { //
                        end = studentsHolds.length - 1
                    }
                    studentsByPageNumber.push(studentsHolds[i])
                }
                this.setState({
                    studentsByPageNumber: studentsByPageNumber,
                    reloadPage: false
                })
            }
        }, 500)
    }

    render() : JSX.Element {
        return (
            <div className="container w-75 mt-4">
                <h5 className="alert alert-dark">Students {this.state.students?.length} Records</h5>
                {this.state.reloadPage && (
                    <>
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
                    </>
                )
                }
                <table className="table mt-3">
                    <thead className="table-dark">
                    <tr className={tableStyle.upperCase}>
                        <th>Id</th>
                        <th>Image</th>
                        <th>Fullname</th>
                        <th>Age</th>
                    </tr>
                    </thead>
                    <tbody>
                    {
                        this.state.studentsByPageNumber?.map((student: Student) => (
                            <tr className={tableStyle.cursorPointer + " " + (this.state.studentId === student.sid ? "table-dark" : "")}
                                key={student.sid}
                                onClick={() => this.handleStudentId(student)}>
                                <td>{this.specifyNumberFormat(student.sid)}</td>
                                <td><img src={student.image} width={40} height={40} alt={"..."}/></td>
                                <td>{student.fullname}</td>
                                <td>{student.age}</td>
                            </tr>
                        ))
                    }
                    </tbody>
                </table>
                <nav aria-label="Page navigation example">
                    <ul className="pagination justify-content-end">
                        <li className={(this.state.pageSelect === 1 ? tableStyle.cursorNotAllowed : tableStyle.cursorPointer) + " page-item " + (this.state.pageSelect === 1 ? "disabled" : "active")}>
                            <a className={"page-link "}  onClick={() => this.onUpdatePagePagination('P')}>Previous</a>
                        </li>
                        {
                            (this.state.totalPageNumber && this.state.totalPageNumber > 0) && // if true then do after &&
                            this.getTotalPageNumberAsArray().map((pageNumber: number) => (
                                <li className={tableStyle.cursorPointer + " page-item " + (this.state.pageSelect === pageNumber ? "active" : "")}
                                    key={pageNumber}>
                                    <a className="page-link"
                                       onClick={() => this.setPageNumberSelect(pageNumber)}>{pageNumber}</a>
                                </li>
                            ))
                        }
                        <li className={(this.state.pageSelect == this.getTotalPageNumberAsArray().length ? tableStyle.cursorNotAllowed : tableStyle.cursorPointer) +" page-item " + (this.state.pageSelect == this.getTotalPageNumberAsArray().length ? "disabled" : "active")}>
                            <a className="page-link" onClick={() => this.onUpdatePagePagination('N')}>Next</a>
                        </li>
                    </ul>
                </nav>
            </div>
        );
    }
}