import { useState } from "react";
import "../Styles/Topbar.css"
import { CiSearch } from "react-icons/ci";
import { FaUserCircle } from "react-icons/fa";
import { IoIosNotificationsOutline } from "react-icons/io";
import { MdOutlineModeNight } from "react-icons/md";


function Topbar() {
    const [isDark,setIsDark] = useState(false)
    return (<>
        <div className={`top-bar ${isDark ? "top-bar-active" : ""}`}>
            <div className="search">
                <span><CiSearch /></span>
                <input type="text" placeholder="Search tasks...." />
            </div>

            <div className="user-side">
                <button className="notification"><span>< IoIosNotificationsOutline /></span></button>
                <button className="set-mode" onClick={()=>(setIsDark(!isDark))}><span><MdOutlineModeNight /></span></button>
                <div className="profile"><span><FaUserCircle /></span></div>
            </div>
        </div>
        
    </>)
    
}

export default Topbar;


