import "../Styles/AddTask.css"

function AddTask(){
    return (<>
    <div className="add-task">
        <form>
            <div className="title">
                <label htmlFor="title">Title</label>
                <input type="text" id="title" placeholder="Enter the title of task." />
            </div>
            <div className="description">
                <label htmlFor="description">Description</label>
                <input type="text" id="description" placeholder="Enter the description." />
            </div>
            <div className="duedate">
                <label htmlFor="duedate">Duedate</label>
                <input type="date" id="duedate"/>
            </div>
            <div className="priority">
                <label htmlFor="priority">Priority</label>
                <select id="priority">
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>
            </div>
            <div className="submit">
                <input type="submit" />
            </div>
        </form>
    </div>
    </>)
}

export default AddTask;