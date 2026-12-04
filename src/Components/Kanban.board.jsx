import Taskcolumn from "./Taskcolumn";
import "../Styles/Board.css"

function Board(){
    return (<>
        <div className="board">
            <Taskcolumn text={"To do"}/>
            <Taskcolumn text={"In Progress"}/>
            <Taskcolumn text={"Completed"}/>
        </div>
    </>)
}

export default Board;
