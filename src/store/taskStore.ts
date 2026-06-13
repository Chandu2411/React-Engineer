import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Priority = 'Low' | 'Medium' | 'High';
export type Filter = 'All' | 'Pending' | 'Done';

export interface Task {
  id: string;
  title: string;
  priority: Priority;
  done: boolean;
  createdAt: number;
}

interface TaskStore {
  tasks: Task[];
  activeFilter: Filter;
  addTask: (title: string, priority: Priority) => void;
  toggleDone: (id: string) => void;
  setFilter: (filter: Filter) => void;
  deleteTask: (id: string) => void;
}

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],
      activeFilter: 'All',
      addTask: (title, priority) =>
        set((state) => ({
          tasks: [
            {
              id: crypto.randomUUID(),
              title,
              priority,
              done: false,
              createdAt: Date.now(),
            },
            ...state.tasks,
          ],
        })),
      toggleDone: (id) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === id ? { ...t, done: !t.done } : t
          ),
        })),
      setFilter: (filter) => set({ activeFilter: filter }),
      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
        })),
    }),
    { name: 'task-manager-store' }
  )
);
