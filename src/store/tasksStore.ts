import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Task, TasksState, TasksActions } from '../domain/types';
import { generateTaskId, validateTaskTitle } from '../domain/utils/task';

const DEFAULT_TASKS_STATE: TasksState = {
  tasks: [],
};

export const useTasksStore = create<TasksState & TasksActions>()(
  persist(
    (set) => ({
      ...DEFAULT_TASKS_STATE,

      addTask: (title: string) => {
        if (!validateTaskTitle(title)) return;

        const newTask: Task = {
          id: generateTaskId(),
          title: title.trim(),
          completed: false,
          createdAt: Date.now(),
        };

        set((state) => ({
          tasks: [newTask, ...state.tasks],
        }));
      },

      removeTask: (id: string) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      toggleTask: (id: string) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, completed: !task.completed } : task
          ),
        })),

      clearCompleted: () =>
        set((state) => ({
          tasks: state.tasks.filter((task) => !task.completed),
        })),
    }),
    {
      name: 'poomo-tasks',
    }
  )
);
