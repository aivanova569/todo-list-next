"use client";
import { useCallback, useEffect, useMemo, useState } from "react";

import TaskList from "@/components/TaskList";
import Header from "@/components/Header";
import TaskForm from "@/components/TaskForm";
import ClientOnlyWrapper from "@/components/ClientOnlyWrapper";
import { generateId } from "@/utils";

import {Task, TaskFilter} from "@/shared/types/task";

import {STORAGE_KEYS} from "@/constants";

export default function Home() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [filter, setFilter] = useState<TaskFilter>("all");
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const stats = useMemo(() => {
        const total = tasks.length;
        const done = tasks.filter((t) => t.completed).length;
        return { total, done };
    }, [tasks]);

    const onToggleTask = useCallback((id: string) => {
        setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
    }, []);

    const onSaveTask = useCallback((payload: Omit<Task, "id"> & { id?: string }) => {
        if (payload.id) {
            setTasks((prev) =>
                prev.map((t) => (t.id === payload.id ? { ...t, ...payload, id: payload.id } : t))
            );
            setEditingTask(null);
        } else {
            const newTask: Task = {
                id: generateId(),
                title: payload.title,
                description: payload.description,
                completed: payload.completed,
            };
            setTasks((prev) => [newTask, ...prev]);
        }
    }, []);

    const onDelete = (id: string) => {
        setTasks((prev) => prev.filter((t) => t.id !== id));
        if (editingTask?.id === id) setEditingTask(null);
    };

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.TASKS);
            if (raw) {
                const parsed: Task[] = JSON.parse(raw);
                if (Array.isArray(parsed)) setTasks(parsed);
            }
        } catch {
            console.error("Failed to parse tasks from localStorage");
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEYS.TASKS, JSON.stringify(tasks));
        } catch {
            console.error("Failed to save tasks to localStorage");
        }
    }, [tasks]);

  return (
      <ClientOnlyWrapper>
          <div className="min-h-screen flex justify-center px-4 py-8 bg-slate-950 text-white">
              <div className="w-full max-w-xl">
                  <Header total={stats.total} doneCount={stats.done} filter={filter} onFilterChange={setFilter} />

                  <TaskForm
                      initialTask={editingTask}
                      onCancel={() => setEditingTask(null)}
                      onSubmit={onSaveTask}
                  />

                  {isLoading ? (
                      <div className="text-center text-gray-500 py-8">Loading tasks...</div>
                  ) : (

                      <TaskList
                          tasks={tasks}
                          filter={filter}
                          onToggle={onToggleTask}
                          onEdit={(task: Task) => setEditingTask(task)}
                          onDelete={onDelete}
                      />
                  )}
              </div>
          </div>
      </ClientOnlyWrapper>
  );
}
