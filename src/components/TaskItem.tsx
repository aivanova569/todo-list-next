"use client";

import { Task } from "@/shared/types/task";

type TaskItemProps = {
    task: Task;
    onToggle: (id: string) => void;
    onEdit: (task: Task) => void;
    onDelete: (id: string) => void;
};

const TaskItem = ({ task, onToggle, onEdit, onDelete }: TaskItemProps) => {
    return (
        <div
            className={`group flex flex-col sm:flex-row sm:items-start gap-3 border border-gray-200 rounded-xl p-4 shadow-sm bg-white transition-transform hover:shadow-md`}
        >
            <div className="flex items-start gap-3 flex-1">
                <input
                    id={`task-${task.id}`}
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    className="mt-1 size-5 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <label htmlFor={`task-${task.id}`} className="flex-1 cursor-pointer">
                    <div className="flex items-center justify-between">
                        <h3
                            className={`text-base font-semibold transition-colors ${task.completed ? "line-through text-gray-400" : "text-gray-900"
                            }`}
                        >
                            {task.title}
                        </h3>
                    </div>
                    {task.description && (
                        <p className={`mt-1 text-sm transition-colors ${task.completed ? "text-gray-400" : "text-gray-600"}`}>
                            {task.description}
                        </p>
                    )}
                </label>
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => onEdit(task)}
                    className="px-3 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                >
                    Edit
                </button>
                <button
                    onClick={() => onDelete(task.id)}
                    className="px-3 py-2 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 transition"
                >
                    Remove
                </button>
            </div>
        </div>
    );
};

export default TaskItem;
