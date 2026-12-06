import { useState } from "react";
import "../Styles/Taskcolumn.css"
import Task from "./Task";
import AddTask from "./AddTask.model";

function Taskcolumn({ text }) {
    const [addTask, setAddTask] = useState(false);

    return (<>
        <div className="Taskcolumn">
            <div className="column">
                <h2>{text}.</h2>
                <button onClick={() => setAddTask(open => !open)}>
                    {addTask ? "Cancel" : "Add Task"}
                </button>
            </div>
            <hr />
            <div className="tasks">

                <Task title="Content-Improve"
                    description="Improve the content in the about page"
                    priority="High"
                    duedate="12/05/2026" />

                
                <Task title="Content-Improve"
                    description="Improve the content in the about page"
                    priority="High"
                    duedate="12/05/2026" />



                
                <Task title="Content-Improve"
                    description="Improve the content in the about page"
                    priority="High"
                    duedate="12/05/2026" />        
            </div>
        </div>
        {addTask && (
            <div className="addtask-overlay" onClick={() => setAddTask(false)}>
                <div className="addtask-dialog" onClick={event => event.stopPropagation()}>
                    <AddTask />
                </div>
            </div>
        )}

    </>)
}

export default Taskcolumn;
