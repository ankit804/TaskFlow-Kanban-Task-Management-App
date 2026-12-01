import { NavLink } from "react-router-dom"
import "../Styles/Sidebar.css"
import { RiDashboardFill } from "react-icons/ri";
import { IoMdSettings } from "react-icons/io";
import { IoMdInformationCircle } from "react-icons/io";
import { FaUserCircle } from "react-icons/fa";
import { MdOutlineTaskAlt } from "react-icons/md";


function Sidebar() {
    return (<>
        <nav className="sidebar">
            <div className="logo">
                <h1 className="head-logo"><span><MdOutlineTaskAlt /></span>TaskFlow</h1>
            </div>
            <ul className="navlist">
                <li>
                    <NavLink to="/" end className={({ isActive }) => isActive ? "active" : ""}>
                        <span><RiDashboardFill /></span>
                        Dashboard
                    </NavLink>
                </li>
                <li>
                    <NavLink to="/settings" end className={({ isActive }) => isActive ? "active" : ""}>
                    <span><IoMdSettings /></span>Settings</NavLink>
                </li>
                <li>
                    <NavLink to="/about" end className={({ isActive }) => isActive ? "active" : ""}>
                    <span><IoMdInformationCircle /></span> About</NavLink>
                </li>
            </ul>
            <div className="user">
                <div className="profile"><span><FaUserCircle /></span></div>
                <div className="info">
                    <p className="name">User Name</p>
                    <p className="role">Role</p>
                </div>
            </div>
        </nav>
    </>)
}

export default Sidebar;




