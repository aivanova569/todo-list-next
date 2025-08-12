"use client";
import { FaEdit, FaTrashAlt } from "react-icons/fa";

import SharedCheckbox from "@/shared/components/SharedCheckbox";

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
            className={`group flex flex-col sm:flex-row sm:items-start gap-3 rounded-xl p-4 bg-slate-800 transition-transform hover:shadow-xl hover:shadow-purple-700`}
        >
            <div className="flex items-start gap-3 flex-1">
                <SharedCheckbox
                    id={`task-${task.id}`}
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    name='task-checkbox'
                />
                <label htmlFor={`task-${task.id}`} className="flex-1 cursor-pointer">
                    <div className="flex items-center justify-between">
                        <h3
                            className={`text-base font-semibold transition-colors ${task.completed ? "line-through text-teal-500" : "text-violet-400"
                            }`}
                        >
                            {task.title}
                        </h3>
                    </div>
                    {task.description && (
                        <p className="mt-1 text-sm transition-colors text-gray-400">
                            {task.description}
                        </p>
                    )}
                </label>
            </div>
            <div className="flex items-center gap-2">
                {!task.completed && (
                    <button
                        onClick={() => onEdit(task)}
                        className="px-3 py-2 rounded-lg border border-purple-300 hover:bg-purple-100 text-purple-300 transition"
                    >
                       <FaEdit />
                    </button>
                )}
                <button
                    onClick={() => onDelete(task.id)}
                    className="px-3 py-2 rounded-lg border border-pink-800 text-pink-800 hover:bg-pink-300 transition"
                >
                    <FaTrashAlt />
                </button>
            </div>
        </div>
    );
};

export default TaskItem;
