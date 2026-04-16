import { Task } from '../types';

const STORAGE_KEY = 'kanban-tasks';

export const storage = {
  getTasks: (): Task[] => {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },
  
  saveTasks: (tasks: Task[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  },
  
  addTask: (task: Task) => {
    const tasks = storage.getTasks();
    tasks.push(task);
    storage.saveTasks(tasks);
  },
  
  updateTask: (updatedTask: Task) => {
    const tasks = storage.getTasks();
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      tasks[index] = { ...updatedTask, updatedAt: Date.now() };
      storage.saveTasks(tasks);
    }
  },
  
  deleteTask: (id: string) => {
    const tasks = storage.getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    storage.saveTasks(filtered);
  },
  
  moveTask: (taskId: string, newStatus: string) => {
    const tasks = storage.getTasks();
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
      tasks[index].status = newStatus;
      tasks[index].updatedAt = Date.now();
      storage.saveTasks(tasks);
    }
  }
};
