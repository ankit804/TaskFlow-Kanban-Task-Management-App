import Taskcolumn from "./Taskcolumn";
import "../Styles/Board.css"

function Board({ tasks, onAddTask }) {
    return (<>
        <div className="board">
            <Taskcolumn text="To do" tasks={tasks.filter(task => task.status === "To do")} onAddTask={onAddTask} />
            <Taskcolumn text="In Progress" tasks={tasks.filter(task => task.status === "In Progress")} onAddTask={onAddTask} />
            <Taskcolumn text="Completed" tasks={tasks.filter(task => task.status === "Completed")} onAddTask={onAddTask} />
        </div>
    </>)
}

export default Board;
