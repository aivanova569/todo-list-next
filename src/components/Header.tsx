import TaskFilters from "@/components/TaskFilters";

import {TaskFilter} from "@/shared/types/task";

type HeaderProps = {
    total: number;
    doneCount: number;
    filter: TaskFilter;
    onFilterChange: (filter: TaskFilter) => void;
};

const Header = ({ total, doneCount, filter, onFilterChange }: HeaderProps) => {
    return (
        <header className="mb-4 sm:mb-6">
            <h1 className="text-2xl font-bold mb-6">Todo List</h1>
            <div className="flex items-center justify-between gap-3">
                <div className="text-sm text-gray-500 mt-1">
                    <p>
                        Total: {total} · Done: {doneCount}
                    </p>
                </div>

                <TaskFilters current={filter} onChange={onFilterChange} />
            </div>
        </header>
    );
};

export default Header;
