'use client';
import React, { useCallback, useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';

type Task = {
    id: string;
    text: string;
    completed: boolean;
};

const TaskItem = React.memo(
    ({ 
        task, 
        onToggle, 
        onDelete }: { 
            task: Task; 
            onToggle: (id: string) => void; 
            onDelete: (id: string) => void; }) => {
                return (
                    <li className="group flex items-center justify-between gap-3 animate-in fade-in slide-in-from-bottom-2">
                        <button
                          onClick={() => onToggle(task.id)}
                          className={`flex-1 text-left text-lg font-light truncate transition-all duration-300 ${
                            task.completed ? 'text-neutral-300 line-through decoration-neutral-300' : 'text-neutral-900 hover:text-neutral-600'
                        }`}
                        >
                            {task.text}
                        </button>

                        <button
                          onClick={() => onDelete(task.id)}
                          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-neutral-400 hover:text-red-500"
                        >
                          <X size={18} />
                        </button>
                    </li>
                );
            }
        );

TaskItem.displayName = 'TaskItem';

export default function FocusList() {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [inputValue, setInputValue] = useState('');
    const [isMounted, setIsMounted] = useState(false);

    //1. Load tasks from localStorage on mount (client-side only)
    useEffect(() => {
        try {
        const storedTasks = localStorage.getItem('zen-tasks');
        if (storedTasks)setTasks(JSON.parse(storedTasks));
        } catch {
            localStorage.removeItem('zen-tasks');
        } finally {setIsMounted(true);}
    }, []);
    //2. Save tasks to localStorage whenever they change
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem('zen-tasks', JSON.stringify(tasks));
        }
    }, [tasks, isMounted]);

    const addTask = useCallback((e: React.FormEvent) => {
        e.preventDefault();
        if (!inputValue.trim() || tasks.length >= 3) return;

        setTasks(prev => [
            ...prev,
            { 
                id: crypto.randomUUID() ?? Date.now().toString(), 
                text: inputValue, 
                completed: false }
        ]);
        setInputValue('');
    }, [inputValue, tasks.length]);
    const toggleTaskCompletion = useCallback((id: string) => {
        setTasks(prev => 
            prev.map(task => task.id === id ? { ...task, completed: !task.completed } : task

            )
        );
    }, []);
    const deleteTask = useCallback((id: string) => {
        setTasks(prev => prev.filter(task => task.id !== id));
    }, []);

    //Prevent hydration mismatch by rendering nothing until mounted
    if (!isMounted) return null;
    
    return (
        <div className="flex flex-col gap-6 w-full max-w-md">
          <div className="flex justify-between items-baseline">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                Focus List ({tasks.length}/3)
            </h2>
          </div> 
          
          {/* Task List */} 
          <ul className="space-y-4">
            {tasks.map((task) => (
                <TaskItem key={task.id} task={task} onToggle={toggleTaskCompletion} onDelete={deleteTask} />
            ))}
          </ul>

          {/* The Input - Only show when there are less than 3 tasks */}
          {tasks.length < 3 ? (
            <form onSubmit={addTask} className="relative mt-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Add a new task..."
                className="w-full bg-transparent border-b border-neutral-700 py-2 text-lg font-light text-neutral-900 placeholder:text-neutral-300 focus:outline-none focus:border-neutral-400 transition-colors"
                autoFocus
              />
              <button
                type="submit"
                disabled={!inputValue.trim()}
                className="absolute right-0 top-2 text-neutral-400 hover:text-neutral-900 disabled:opacity-0 transition-all"
              >
                <Plus size={24} />
              </button>
            </form>
          ) : (
            <p className="text-sm text-neutral-500 italic mt-2">
                Focus limit reached. Complete a task to add another.
            </p>
          )}
        </div>
      );
    };