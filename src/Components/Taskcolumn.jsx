import "../Styles/Taskcolumn.css"
import Task from "./Task";

function Taskcolumn({ text }) {
    return (<>
        <div className="Taskcolumn">
            <div className="column">
                <h2>{text}.</h2>
                <button>Add Task</button>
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


    </>)
}

export default Taskcolumn;