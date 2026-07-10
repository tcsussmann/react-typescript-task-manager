import { createContext, useState } from "react";
import type { ReactNode } from "react";
import type { Task } from "../types/Task";

interface TaskContextType {
    tasks: Task[];
    addTask: (task: Task) => void;
    deleteTask: (id: number) => void;
    editTask: (updatedTask: Task) => void;
}

export const TaskContext = createContext<TaskContextType>({
    tasks: [],
    addTask: () => {},
    deleteTask: () => {},
    editTask: () => {},
});

interface ProviderProps {
    children: ReactNode;
}

export const TaskProvider = ({ children }: ProviderProps) => {
    const [tasks, setTasks] = useState<Task[]>([]);

    const addTask = (task: Task) => {
        setTasks((currentTasks) => [...currentTasks, task]);
    };
    const deleteTask = (id: number) => {
    setTasks((currentTasks) =>
        currentTasks.filter((task) => task.id !== id)
    );
};

    const editTask = (updatedTask: Task) => {
        setTasks((currentTasks) =>
            currentTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
        );
    };

    return (
        <TaskContext.Provider value={{ tasks, addTask, deleteTask, editTask }}>
            {children}
        </TaskContext.Provider>
    );
};