import './App.css'
import {NavigationComponent} from "./components/menubar/NavigationComponent.tsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {PaginationAComponent} from "./components/programs/PaginationAComponent.tsx";
import {PaginationBComponent} from "./components/programs/PaginationBComponent.tsx";
import {PaginationCComponent} from "./components/programs/PaginationCComponent.tsx";
import {PaginationServiceApiComponent} from "./components/programs/PaginationServiceApiComponent.tsx";
import {MockDataService} from "./services/mock-data-service.ts";

function App(): JSX.Element {

    const mockDataService: MockDataService = new MockDataService();

    return (
        <BrowserRouter>
            <NavigationComponent/>
            <Routes>
                <Route path={"/pagination-a"}
                       element={
                           <PaginationAComponent students={mockDataService.getStudents()}/>
                       }>
                </Route>
                <Route path={"/pagination-b"}
                       element={<PaginationBComponent employees={mockDataService.getEmployees()}/>
                       }>
                </Route>
                <Route path={"/pagination-c"}
                       element={<PaginationCComponent/>
                       }>
                </Route>
                <Route path={"/pagination-service-api"} element={<PaginationServiceApiComponent/>}></Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
