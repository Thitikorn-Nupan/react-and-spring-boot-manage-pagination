import {Menubar} from "primereact/menubar";
import {NavigateFunction, useNavigate} from "react-router-dom";

export function NavigationComponent(): JSX.Element {
    const navigate: NavigateFunction = useNavigate();
    const start: JSX.Element = (<img alt="logo" src="/src/assets/react.svg" height="40" className="mr-2"></img>);
    const items: ({ label: string , icon: string,items?: undefined } | { label: string, icon: string, items: {
            label: string
            icon: string
            command: () => void
        }[] })[] = [
        {
            label: 'Home',
            icon: 'pi pi-home',
        },
        {
            label: 'Programs',
            icon: 'pi pi-search',
            items: [
                {
                    label: 'Pagination A',
                    icon: 'pi pi-bolt',
                    // url: '/pagination-a', // use url to go BrowserRouter but re-render
                    command: () => {
                        // use useNavigate to go BrowserRouter no re-render
                        navigate('/pagination-a');
                    }
                },
                {
                    label: 'Pagination B',
                    icon: 'pi pi-server',
                    command: () => navigate('/pagination-b'),

                },
                {
                    label: 'Pagination C',
                    icon: 'pi pi-pencil',
                    command: () => navigate('/pagination-c'),
                },
                {
                    label: 'Pagination + Service API',
                    icon: 'pi pi-palette',
                    command: () => navigate('/pagination-service-api'),
                }
            ]
        },
    ];
    return <Menubar start={start} model={items}/> // start is logo

}