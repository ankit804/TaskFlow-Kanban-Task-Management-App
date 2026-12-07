import { MdModeEditOutline } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import "../Styles/Task.css"

function Task({ title, description, priority, duedate }) {
    
    return (<>
        <div className="task-card">
            <h1>{title}</h1>
            <p>{description}</p>
            <h4>{duedate}</h4>
            <div className="btns">
                <h3>{priority}</h3>
                <div className="btn">
                    <button><MdModeEditOutline /></button>
                    <button><MdDelete /></button>
                </div>

            </div>
        </div>
    </>)
}

export default Task;
