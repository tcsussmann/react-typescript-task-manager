import { useContext } from "react";
import TaskForm from "../components/TaskForm";
import TaskCard from "../components/TaskCard";
import { TaskContext } from "../context/TaskContext";

const Dashboard = () => {

    const { tasks } = useContext(TaskContext);

    return (
        <div>

            <h1>Task Dashboard</h1>

            <TaskForm />

            <h2>Tasks</h2>

            <ul>
                {tasks.map((task) => (
                    <TaskCard 
                        key={task.id}
                        task={task}
                     />
            ))}
            </ul>

        </div>
    );
};

export default Dashboard;