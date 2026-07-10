import { useContext, useState } from "react";
import type { Task } from "../types/Task";
import { TaskContext } from "../context/TaskContext";

const TaskForm = () => {
    const { addTask } = useContext(TaskContext);

    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();

        const newTask: Task = {
            id: Date.now(),
            title: title,
            description: description,
            completed: false,
            createdAt: new Date().toISOString()
        };

        addTask(newTask);

        setTitle("");
        setDescription("");
    };


    return (
        <form onSubmit={handleSubmit}>

            <h2>Create Task</h2>

            <input
                type="text"
                placeholder="Task title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <br />

            <textarea
                placeholder="Task description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />

            <br />

            <button type="submit">
                Add Task
            </button>

        </form>
    );
};

export default TaskForm;