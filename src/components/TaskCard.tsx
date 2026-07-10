import { useContext, useState } from "react";
import type { Task } from "../types/Task";
import { TaskContext } from "../context/TaskContext";
import { Link } from "react-router-dom";

interface TaskCardProps {
  task: Task;
}

const TaskCard = ({ task }: TaskCardProps) => {
  const { deleteTask, editTask } = useContext(TaskContext);

  const [editing, setEditing] = useState(false);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);

  const handleSave = () => {
    if (!title.trim() || !description.trim()) {
      alert("Title and description are required.");
      return;
    }

    const updatedTask: Task = {
      ...task,
      title,
      description,
    };

    editTask(updatedTask);

    setEditing(false);
  };

  const handleCancel = () => {
    setTitle(task.title);
    setDescription(task.description);
    setEditing(false);
  };

  const toggleComplete = () => {
    editTask({
      ...task,
      completed: !task.completed,
    });
  };

  return (
    <div>
      {editing ? (
        <>
          <input value={title} onChange={(e) => setTitle(e.target.value)} />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <button onClick={handleSave}>Save</button>

          <button onClick={handleCancel}>Cancel</button>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p>Created: {new Date(task.createdAt).toLocaleDateString()}</p>

          <p>Status: {task.completed ? "Completed" : "Incomplete"}</p>

          <button onClick={toggleComplete}>Toggle Complete</button>

          <button onClick={() => setEditing(true)}>Edit</button>

          <button onClick={() => deleteTask(task.id)}>Delete</button>

            <Link to={`/tasks/${task.id}`}>View Details</Link>
        </>
      )}
    </div>
  );
};

export default TaskCard;
