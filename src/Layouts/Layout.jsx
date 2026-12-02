import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import "../Styles/Layout.css"
import { Outlet } from "react-router-dom";


function Layout() {
    return (<>
        <div className="main-layout">
            <Sidebar />
            <Topbar />
            <Outlet />
        </div>
    </>)
}

export default Layout;