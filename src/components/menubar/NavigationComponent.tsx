import {Menubar} from "primereact/menubar";
import {useNavigate} from "react-router-dom";

export function NavigationComponent() {
    const navigate = useNavigate();
    const start = (<img alt="logo" src="/src/assets/react.svg" height="40" className="mr-2"></img>);
    const items = [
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
                    command : () => navigate('/pagination-b'),

                },
                {
                    label: 'Pagination C',
                    icon: 'pi pi-pencil',
                    command : () => navigate('/pagination-c'),
                },
                {
                    label: 'Pagination + Service API',
                    icon: 'pi pi-palette',
                    command : () => navigate('/pagination-service-api'),
                }
            ]
        },
    ];
    return (
        // start is logo
        <Menubar start={start} model={items}/>
    )
}