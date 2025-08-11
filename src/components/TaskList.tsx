"use client";
import TaskItem from "@/components/TaskItem";

import { Task, TaskFilter } from "@/shared/types/task";

type TaskListProps = {
    tasks: Task[];
    filter: TaskFilter;
    onToggle: (id: string) => void;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
};

const filterTasks = (tasks: Task[], filter: TaskFilter): Task[] => {
    const filters: Record<TaskFilter, (task: Task) => boolean> = {
        completed: (t) => t.completed,
        incomplete: (t) => !t.completed,
        all: () => true,
    };

    return tasks.filter(filters[filter] ?? (() => true));
}

const TaskList = ({ tasks, filter, onToggle, onEdit, onDelete }: TaskListProps) => {
    const visibleTasks = filterTasks(tasks, filter);

    if (visibleTasks.length === 0) {
        return (
            <div className="text-center text-gray-500 py-8">No tasks for display</div>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-3 mt-4">
            {visibleTasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default TaskList;
