import {Component} from "react";
import {PaginationComponent} from "../intermediary/PaginationComponent.tsx";
import {MockDataService} from "../../services/mock-data-service.ts";

export class PaginationCComponent extends Component<any,any> {

    private readonly mockDataSevice:MockDataService;

    constructor(prop:any) {
        super(prop)
        this.mockDataSevice = new MockDataService();
    }

    render()  : JSX.Element {
        return (
            <>
                <PaginationComponent datas={this.mockDataSevice.getEmployees()}
                                     dataHaderName={"Employees"}
                                     dataIdName={"eid"}/>
                <PaginationComponent datas={this.mockDataSevice.getStudents()}
                                     dataHaderName={"Students"}
                                     dataIdName={"sid"}/>
            </>
        );
    }
}