import Sidebar from "../Components/Sidebar";

import "../Styles/Layout.css"
import { Outlet } from "react-router-dom";


function Layout() {
    return (
        <div className="main-layout">
            <Sidebar />
            <main className="main-content">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout;
