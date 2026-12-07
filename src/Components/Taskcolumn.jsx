import { useState } from "react";
import "../Styles/Taskcolumn.css";
import Task from "./Task";
import AddTask from "./AddTask.model";

function Taskcolumn({ text, tasks, onAddTask }) {
    const [addTask, setAddTask] = useState(false);

    function handleAddTask(task) {
        onAddTask(task, text);
        setAddTask(false);
    }

    return (
        <>
            <div className="Taskcolumn">
                <div className="column">
                    <h2>{text}.</h2>
                    <button onClick={() => setAddTask(open => !open)}>
                        {addTask ? "Cancel" : "Add Task"}
                    </button>
                </div>
                <hr />
                <div className="tasks">
                    {tasks.map(task => (
                        <Task
                            key={task.id}
                            title={task.title}
                            description={task.description}
                            priority={task.priority}
                            duedate={task.duedate}
                        />
                    ))}
                </div>
            </div>
            {addTask && (
                <div className="addtask-overlay" onClick={() => setAddTask(false)}>
                    <div className="addtask-dialog" onClick={event => event.stopPropagation()}>
                        <AddTask onSubmit={handleAddTask} />
                    </div>
                </div>
            )}
        </>
    );
}

export default Taskcolumn;
