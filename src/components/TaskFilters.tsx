"use client";

import { TaskFilter } from "@/shared/types/task";

type TaskFiltersProps = {
    current: TaskFilter;
    onChange: (filter: TaskFilter) => void;
};

const buttons: Array<{ key: TaskFilter; label: string }> = [
    { key: "all", label: "All" },
    { key: "completed", label: "Completed" },
    { key: "incomplete", label: "Incomplete" },
];

const TaskFilters = ({ current, onChange }: TaskFiltersProps) => {
    return (
        <div className="inline-flex items-center gap-2 bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
            {buttons.map(({ key, label }) => {
                const isActive = current === key;
                return (
                    <button
                        key={key}
                        onClick={() => onChange(key)}
                        className={`px-3 py-1.5 rounded-lg text-sm transition-colors cursor-pointer ${isActive
                            ? "bg-blue-600 text-white"
                            : "text-gray-700 hover:bg-gray-100"
                        }`}
                    >
                        {label}
                    </button>
                );
            })}
        </div>
    );
};

export default TaskFilters;
