import {NavLink} from "react-router-dom"
import "../Styles/Sidebar.css"


function Sidebar(){
    return (<>
        <nav className="sidebar">
            <div className="logo">
                <h1>TaskFlow</h1>
            </div>
            <ul className="navlist">
                <NavLink to="/">Dashboard</NavLink>
                <NavLink to="/settings">Settings</NavLink>
                <NavLink to="/about">About</NavLink>
            </ul>
        </nav>
    </>)
}

export default Sidebar;