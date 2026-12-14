import { useState } from "react";
import "../Styles/AddTask.css";

const emptyForm = {
    title: "",
    description: "",
    duedate: "",
    priority: "Medium",
};

function AddTask({ onSubmit, initialTask = emptyForm, submitLabel = "Add task" }) {
    const [formData, setFormData] = useState(() => ({ ...emptyForm, ...initialTask }));

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData(current => ({ ...current, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();
        onSubmit(formData);
    }

    return (
        <div className="add-task">
            <form onSubmit={handleSubmit}>
                <div className="title">
                    <label htmlFor="task-title">Title</label>
                    <input
                        type="text"
                        id="task-title"
                        name="title"
                        placeholder="Enter the title of task."
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="description">
                    <label htmlFor="task-description">Description</label>
                    <input
                        type="text"
                        id="task-description"
                        name="description"
                        placeholder="Enter the description."
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>
                <div className="duedate">
                    <label htmlFor="task-duedate">Due date</label>
                    <input
                        type="date"
                        id="task-duedate"
                        name="duedate"
                        value={formData.duedate}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="priority">
                    <label htmlFor="task-priority">Priority</label>
                    <select
                        id="task-priority"
                        name="priority"
                        value={formData.priority}
                        onChange={handleChange}
                    >
                        <option value="High">High</option>
                        <option value="Medium">Medium</option>
                        <option value="Low">Low</option>
                    </select>
                </div>
                <div className="submit">
                    <button type="submit">{submitLabel}</button>
                </div>
            </form>
        </div>
    );
}

export default AddTask;
