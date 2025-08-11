export type TaskId = string;

export interface Task {
    id: TaskId;
    title: string;
    description: string;
    completed: boolean;
}

export type TaskFilter = "all" | "completed" | "incomplete";
