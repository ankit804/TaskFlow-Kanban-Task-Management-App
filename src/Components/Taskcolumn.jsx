import "../Styles/Taskcolumn.css"

function Taskcolumn({ text }) {
    return (<>
        <div className="Taskcolumn">
            <div className="column">
                <h2>{text}.</h2>
                <button>Add Task</button>
            </div>
            <hr />
            <div className="tasks">

            </div>
        </div>


    </>)
}

export default Taskcolumn;