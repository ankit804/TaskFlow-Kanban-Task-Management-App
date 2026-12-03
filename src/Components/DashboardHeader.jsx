import "../Styles/DashboardHeader.css"
function DashboardHeader() {
    return (<>
        <div className="dash-head">
            <div className="text">
                <h1>My Tasks</h1>
                <p>Organize, prioritize and get things done!</p>
            </div>
            <div className="btn">
                <button>Add Task</button>
            </div>
        </div>
    </>)
}

export default DashboardHeader;