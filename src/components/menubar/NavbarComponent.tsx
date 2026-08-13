import {useState} from "react";
import {Link} from "react-router-dom";

type RouteLink = {
    label: string
    to: string
}
export function NavbarComponent() : JSX.Element {
    const routeLinks : { routeLink:RouteLink,routeLinks:RouteLink[] }[] = [
        {routeLink : {label : 'home' , to : ''} , routeLinks : []},
        {routeLink : {label : 'about' , to : ''} , routeLinks : []},
        {routeLink : {label : 'contact' , to : ''} , routeLinks : []},
        {routeLink : {label : 'program' , to : ''} , routeLinks : [
                {label : 'pagination-a' , to : '/pagination-a'},
                {label : 'pagination-b' , to : '/pagination-b'},
                {label : 'pagination-c' , to : '/pagination-c'},
                {label : 'pagination + service api' , to : '/pagination-service-api'},
            ]
        },
    ]
    const [subRouterLinkClick,setSubRouterLinkClick] = useState(false)

    return (
        <nav className="bg-white border-gray-200 dark:bg-gray-900 dark:border-gray-700">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a className="flex items-center space-x-3 rtl:space-x-reverse">
                    <img src="https://flowbite.com/images/logo.svg" className="h-8" alt="Flowbite Logo"/>
                    <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">Flowbite</span>
                </a>
                <div className="hidden w-full md:block md:w-auto" id="navbar-dropdown">
                    <ul className="flex flex-col font-medium p-4 md:p-0 mt-4 border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-white dark:bg-gray-800 md:dark:bg-gray-900 dark:border-gray-700">
                        { routeLinks.map((data,index) => (
                            data.routeLinks.length === 0 ?
                            (
                                <li key={index}>
                                    <Link
                                        to={data.routeLink.to}
                                        className="cursor-pointer block py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 dark:text-white md:dark:hover:text-blue-500 dark:hover:bg-gray-700 dark:hover:text-white md:dark:hover:bg-transparent"
                                        aria-current="page">{data.routeLink.label}</Link>
                                </li>
                            ) :
                                (
                                    <li key={index} >
                                        <button
                                                onClick={() => setSubRouterLinkClick(!subRouterLinkClick)}
                                                id="dropdownNavbarLink"
                                                data-dropdown-toggle="dropdownNavbar"
                                                className="cursor-pointer flex items-center justify-between w-full py-2 px-3 text-gray-900 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:border-0 md:hover:text-blue-700 md:p-0 md:w-auto dark:text-white md:dark:hover:text-blue-500 dark:focus:text-white dark:border-gray-700 dark:hover:bg-gray-700 md:dark:hover:bg-transparent">
                                            {data.routeLink.label}
                                            <svg
                                                className="w-2.5 h-2.5 ms-2.5" aria-hidden="true"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none" viewBox="0 0 10 6">
                                                <path stroke="currentColor" strokeLinecap="round"
                                                      strokeLinejoin="round"
                                                      strokeWidth="2" d="m1 1 4 4 4-4"/>
                                            </svg>
                                        </button>
                                        <div id="dropdownNavbar"
                                             className={"z-10 font-normal bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700 dark:divide-gray-600 " +(subRouterLinkClick ? "absolute" : "hidden")}>
                                            <ul className="py-2 text-sm text-gray-700 dark:text-gray-400"
                                                aria-labelledby="dropdownLargeButton">
                                                {data.routeLinks.map((data, index) => (
                                                    <li key={index+100} >
                                                        <Link
                                                           to={data.to}
                                                           onClick={() => setSubRouterLinkClick(!subRouterLinkClick)}
                                                           className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white">
                                                            {data.label}
                                                        </Link>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </li>
                                )
                        ))}
                    </ul>
                </div>
            </div>
        </nav>

    )
}