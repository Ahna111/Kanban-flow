import { useState, useEffect } from 'react';
import { Task, Column as ColumnType, DEFAULT_COLUMNS, Priority } from '../types';
import { storage } from '../lib/storage';
import { Column } from './Column';
import { Button } from './ui/button';
import { Plus, Layout, Search, Filter } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';

export function KanbanBoard() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');

  useEffect(() => {
    setTasks(storage.getTasks());
  }, []);

  const handleAddTask = () => {
    setEditingTask(null);
    setTitle('');
    setDescription('');
    setPriority('medium');
    setIsDialogOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || '');
    setPriority(task.priority);
    setIsDialogOpen(true);
  };

  const handleDeleteTask = (id: string) => {
    storage.deleteTask(id);
    setTasks(storage.getTasks());
  };

  const handleSaveTask = () => {
    if (!title.trim()) return;

    if (editingTask) {
      const updatedTask: Task = {
        ...editingTask,
        title,
        description,
        priority,
      };
      storage.updateTask(updatedTask);
    } else {
      const newTask: Task = {
        id: crypto.randomUUID(),
        title,
        description,
        status: 'todo',
        priority,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      };
      storage.addTask(newTask);
    }

    setTasks(storage.getTasks());
    setIsDialogOpen(false);
  };

  const handleDrop = (taskId: string, newStatus: string) => {
    storage.moveTask(taskId, newStatus);
    setTasks(storage.getTasks());
  };

  const filteredTasks = tasks.filter(task => 
    task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/50 px-6 py-4 flex items-center justify-between bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="bg-primary p-2 rounded-lg">
            <Layout className="h-5 w-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Kanban Flow</h1>
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">Project Management</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Search tasks..." 
              className="pl-9 bg-muted/50 border-none focus-visible:ring-1"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button onClick={handleAddTask} className="gap-2 shadow-lg shadow-primary/20">
            <Plus className="h-4 w-4" /> New Task
          </Button>
        </div>
      </header>

      {/* Board */}
      <main className="flex-1 overflow-x-auto p-6 flex gap-6 items-start">
        {DEFAULT_COLUMNS.map((column) => (
          <Column
            key={column.id}
            column={column}
            tasks={filteredTasks.filter((t) => t.status === column.id)}
            onDeleteTask={handleDeleteTask}
            onEditTask={handleEditTask}
            onDrop={handleDrop}
          />
        ))}
      </main>

      {/* Task Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{editingTask ? 'Edit Task' : 'Create New Task'}</DialogTitle>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <label htmlFor="title" className="text-sm font-semibold">Title</label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
              />
            </div>
            <div className="grid gap-2">
              <label htmlFor="description" className="text-sm font-semibold">Description</label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add more details..."
                className="min-h-[100px] resize-none"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-sm font-semibold">Priority</label>
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as Priority[]).map((p) => (
                  <Button
                    key={p}
                    type="button"
                    variant={priority === p ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setPriority(p)}
                    className="flex-1 capitalize"
                  >
                    {p}
                  </Button>
                ))}
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
            <Button onClick={handleSaveTask}>Save Task</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
