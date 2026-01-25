export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export interface TasksState {
  tasks: Task[];
}

export interface TasksActions {
  addTask: (title: string) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;
  clearCompleted: () => void;
}
