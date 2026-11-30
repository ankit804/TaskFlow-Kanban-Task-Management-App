import Sidebar from "../Components/Sidebar";
import { Outlet } from "react-router-dom";

function Layout() {
    return (<>
        <div className="main-layout">
            <Sidebar />
            <Outlet />
        </div>
    </>)
}

export default Layout;