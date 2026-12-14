import Taskcolumn from "./Taskcolumn";
import "../Styles/Board.css"

function Board({ tasks, onAddTask, onEditTask, onDeleteTask }) {
    return (<>
        <div className="board">
            <Taskcolumn text="To do" tasks={tasks.filter(task => task.status === "To do")} onAddTask={onAddTask} onEditTask={onEditTask} onDeleteTask={onDeleteTask} />
            <Taskcolumn text="In Progress" tasks={tasks.filter(task => task.status === "In Progress")} onAddTask={onAddTask} onEditTask={onEditTask} onDeleteTask={onDeleteTask} />
            <Taskcolumn text="Completed" tasks={tasks.filter(task => task.status === "Completed")} onAddTask={onAddTask} onEditTask={onEditTask} onDeleteTask={onDeleteTask} />
        </div>
    </>)
}

export default Board;
