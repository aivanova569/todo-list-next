"use client";

import React, { useEffect, useRef } from "react";

import { Task } from "@/shared/types/task";

type TaskFormProps = {
    initialTask?: Task | null;
    onCancel?: () => void;
    onSubmit: (task: Omit<Task, "id"> & { id?: string }) => void;
};

const TaskForm = ({ initialTask = null, onCancel = () => {}, onSubmit }: TaskFormProps) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const descriptionRef = useRef<HTMLTextAreaElement>(null);

    const isEditing = Boolean(initialTask);

    const onResetForm = () => {
        if (inputRef.current) inputRef.current.value = '';
        if (descriptionRef.current) descriptionRef.current.value = '';
        onCancel();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputRef.current) return;

        const trimmedTitle = inputRef.current.value.trim();
        const trimmedDescription = descriptionRef.current ? descriptionRef.current.value.trim() : '';

        if (trimmedTitle) {
            onSubmit({
                id: initialTask?.id,
                title: trimmedTitle,
                description: trimmedDescription,
                completed: initialTask?.completed ?? false,
            });
        }

        onResetForm();
    };

    useEffect(() => {
        if (initialTask) {
            if (inputRef.current) {
                inputRef.current.value = initialTask.title;
            }
            if (descriptionRef.current) {
                descriptionRef.current.value = initialTask.description || '';
            }
        }
    }, [initialTask]);

    return (
        <form onSubmit={handleSubmit} className="w-full bg-white border border-gray-200 rounded-xl p-4 shadow-sm transition-colors">
            <div className="flex flex-col sm:flex-row gap-3">
                <input
                    type="text"
                    placeholder="Title"
                    ref={inputRef}
                    className="flex-1 rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                    aria-label="Task title"
                    required
                />
                <div className="flex gap-2">
                    {isEditing && (
                        <button
                            type="button"
                            onClick={onResetForm}
                            className="rounded-lg px-4 py-2 border border-gray-300 hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                    )}
                    <button
                        type="submit"
                        className="rounded-lg px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 active:bg-blue-800 transition"
                    >
                        {isEditing ? "Save" : "+ Add"}
                    </button>
                </div>
            </div>
            <div className="mt-3">
                <textarea
                    placeholder="Description (optional)"
                    ref={descriptionRef}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition resize-none"
                    aria-label="Task description"
                />
            </div>
        </form>
    );
};

export default TaskForm;
