import { useState } from "react";
import "../Styles/DashboardHeader.css"
import AddTask from "./AddTask.model";
function DashboardHeader({ onAddTask }) {
    const [addTask,setAddTask] = useState(false)
    
    return (<>
        <div className="dash-head">
            <div className="text">
                <h1>My Tasks</h1>
                <p>Organize, prioritize and get things done!</p>
            </div>
            <div className="btn">
                <button onClick={() => setAddTask(open => !open)}>
                    {addTask ? "Cancel" : "Add Task"}
                </button>
            </div>
        </div>
        {addTask && (
            <div className="addtask-overlay" onClick={() => setAddTask(false)}>
                <div className="addtask-dialog" onClick={event => event.stopPropagation()}>
                    <AddTask onSubmit={task => {
                        onAddTask(task, "To do");
                        setAddTask(false);
                    }} />
                </div>
            </div>
        )}
    </>)
}

export default DashboardHeader;
