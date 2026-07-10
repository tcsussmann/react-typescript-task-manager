import { useContext } from "react";
import { useParams } from "react-router-dom";
import { TaskContext } from "../context/TaskContext";
import { Link } from "react-router-dom";

const TaskDetails = () => {
  const { id } = useParams();

  const { tasks } = useContext(TaskContext);

  const task = tasks.find((task) => task.id === Number(id));

  if (!task) {
    return <h2>Task not found</h2>;
  }

  return (
    <div>

      <h1>Task Details</h1>

      <h2>{task.title}</h2>

      <p>
        Description:
        {task.description}
      </p>

      <p>
        Status:
        {task.completed ? "Completed" : "Incomplete"}
      </p>

      <p>
        Created:
        {new Date(task.createdAt).toLocaleDateString()}
      </p>

        <Link to="/">Back to Dashboard</Link>
        
    </div>
  );
};

export default TaskDetails;
