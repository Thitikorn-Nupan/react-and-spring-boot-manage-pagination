import './App.css'
import {NavbarComponent} from "./components/menubar/NavbarComponent.tsx";
import {BrowserRouter, Routes, Route} from "react-router-dom";
import {PaginationAComponent} from "./components/programs/PaginationAComponent.tsx";
import {PaginationBComponent} from "./components/programs/PaginationBComponent.tsx";
import {PaginationCComponent} from "./components/programs/PaginationCComponent.tsx";
import {PaginationServiceApiComponent} from "./components/programs/PaginationServiceApiComponent.tsx";

function App() : JSX.Element {
    return (
        <BrowserRouter>
            <NavbarComponent/>
            <Routes>
                <Route path={"/pagination-a"}
                       element={
                           <PaginationAComponent/>
                       }>
                </Route>
                <Route path={"/pagination-b"}
                       element={
                           <PaginationBComponent/>
                       }>
                </Route>
                <Route path={"/pagination-c"}
                       element={
                           <PaginationCComponent/>
                       }>
                </Route>
                <Route path={"/pagination-service-api"}
                       element={
                            <PaginationServiceApiComponent/>
                       }>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default App
