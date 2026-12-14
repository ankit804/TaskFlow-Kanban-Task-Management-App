import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import "../Styles/Task.css"
import { useState } from "react";
import AddTask from "./AddTask.model";

function Task({ task, onEdit, onDelete }) {
    const [editing, setEditing] = useState(false);

    function handleDelete() {
        if (window.confirm(`Delete “${task.title}”?`)) {
            onDelete(task.id);
        }
    }
    
    return (<>
        <div className="task-card">
            <h1>{task.title}</h1>
            <p>{task.description}</p>
            <h4>{task.duedate}</h4>
            <div className="btns">
                <h3>{task.priority}</h3>
                <div className="btn">
                    <button onClick={() => setEditing(true)} aria-label={`Edit ${task.title}`}><MdModeEditOutline /></button>
                    <button onClick={handleDelete} aria-label={`Delete ${task.title}`}><MdDelete /></button>
                </div>

            </div>
        </div>
        {editing && (
            <div className="addtask-overlay" onClick={() => setEditing(false)}>
                <div className="addtask-dialog" onClick={event => event.stopPropagation()}>
                    <AddTask
                        initialTask={task}
                        submitLabel="Save changes"
                        onSubmit={updatedTask => {
                            onEdit({ ...task, ...updatedTask });
                            setEditing(false);
                        }}
                    />
                </div>
            </div>
        )}
    </>)
}

export default Task;
