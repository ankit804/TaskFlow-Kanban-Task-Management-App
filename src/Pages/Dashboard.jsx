import Topbar from "../Components/Topbar";
import DashboardHeader from "../Components/DashboardHeader";
import Board from "../Components/Kanban.board";
import "../Styles/Dashboard.css";


function Dashboard() {
    return (
        <div className="dashboard-page">
            <Topbar />
            <section className="dashboard-content">
                <DashboardHeader />
                <Board />
            </section>
        </div>
    )
}

export default Dashboard;
