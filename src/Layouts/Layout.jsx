import Sidebar from "../Components/Sidebar";
import Topbar from "../Components/Topbar";
import DashboardHeader from "../Components/DashboardHeader";

import "../Styles/Layout.css"
import { Outlet } from "react-router-dom";


function Layout() {
    return (<>
        <div className="main-layout">
            <Sidebar />
            <div className="sidepart">
                <Topbar />
                <DashboardHeader />
                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    </>)
}

export default Layout;
