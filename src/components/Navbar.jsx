import { Children, createContext, useContext, useState } from "react"
import {Logo, Morevertical, ExpandBtn, CollapseBtn, UserIcon} from "../assets/Icons.jsx"


const NavbarContext = createContext()

export default function Navbar ({children}) {
    const [expanded, setExpanded] = useState(true)
    return (
        <aside className={`h-screen transition-all duration-300 ${expanded ? "w-64" : "w-20"}`}>

            <nav className='h-full flex flex-col bg-(--body-color) border-r border-(--primary-color) shadow-md'>
                <div  className={`p-4 pb-2 flex justify-between items-center`} >
                    <div className={` flex flex-row items-center px-1.5 gap-2 overflow-hidden transition-all ${expanded? "w-60":"w-12"}`}>
                        <Logo/>

                        <span className="text-xl font-bold text-(--primary-text-color)">
                          SALES APP
                        </span>
                    </div>

                    <button onClick={()=> setExpanded(curr=>!curr)} className='p-1.5 ml-5 text-(--primary-text-color) hover:bg-(--secondary-color) shadow-sm rounded-md'>
                        {expanded? <CollapseBtn/>:<ExpandBtn/>}
                    </button>
                </div>


                <NavbarContext.Provider value={{expanded }}>
                    <ul className="flex-1 px-3">{children}</ul>
                </NavbarContext.Provider>                


                <div className='border-t-gray-300 flex items-center p-3 bg-(--primary-color)'>
                    <div className='w-10 h-10 font-bold mr-2 text-(--primary-color) flex items-center justify-center rounded-lg bg-(--secondary-color)'>
                        <UserIcon/>
                    </div>

                    <div className={`flex-col justify-between items-center overflow-hidden transition-all ${expanded? "w-52":"w-0"}`}>
                        <div className="leading-4">
                            <div className="font-semibold p-1 text-(--secondary-color)">User Name</div>
                            <div className="font-semibold p-1 text-(--secondary-color)">user@gmail.com</div>
                        </div>
                    </div>
                    <Morevertical size={20}/>
                </div>
            </nav>
        </aside>
    )
}

export function NavbarItem ({icon,text, active, alert}) {
    const {expanded} = useContext(NavbarContext)
    return (
        <li className={`
            relative flex items-center py-1 px-4 my-1 
            font-medium rounded-md cursor-pointer 
            transition-colors group
            ${
                active? "bg-gradient-(--secondary-color)" 
                : "hover:bg-(--secondary-color)"
            }
        `}>
            {icon}
            <span className={`overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"}`}>{text}</span>
            {alert && (
                <div className={`absolute right-2 w-2 h-2 rounded bg-(--secondary-color) ${
                    expanded? "":"top-2"}`}/>
                )}

            {!expanded && <div className={`
                absolute left-full rounded-md px-2 py-1 ml-6
                bg-(--secondary-color text-(--primary-text-color text-sm)
                invisible opacity-20 -translate-x-3 transition-all
                group-hover:visible group-hover:opacity-100 group-hover:translate-x-0`}>
                    {text}</div>}
                

        </li>
    )
}