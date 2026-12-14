import { useState } from "react";
import Topbar from "../Components/Topbar";
import DashboardHeader from "../Components/DashboardHeader";
import Board from "../Components/Kanban.board";
import "../Styles/Dashboard.css";


function Dashboard() {
    const [tasks, setTasks] = useState([]);

    function addTask(task, status) {
        setTasks(current => [...current, { ...task, id: Date.now(), status }]);
    }

    function editTask(updatedTask) {
        setTasks(current => current.map(task => task.id === updatedTask.id ? updatedTask : task));
    }

    function deleteTask(taskId) {
        setTasks(current => current.filter(task => task.id !== taskId));
    }

    return (
        <div className="dashboard-page">
            <Topbar />
            <section className="dashboard-content">
                <DashboardHeader onAddTask={addTask} />
                <Board tasks={tasks} onAddTask={addTask} onEditTask={editTask} onDeleteTask={deleteTask} />
            </section>
        </div>
    )
}

export default Dashboard;
