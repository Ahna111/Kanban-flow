import React from 'react';
import { Column as ColumnType, Task } from '../types';
import { TaskCard } from './TaskCard';
import { ScrollArea } from './ui/scroll-area';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'motion/react';

interface ColumnProps {
  column: ColumnType;
  tasks: Task[];
  onDeleteTask: (id: string) => void;
  onEditTask: (task: Task) => void;
  onDrop: (taskId: string, columnId: string) => void;
}

export function Column({ column, tasks, onDeleteTask, onEditTask, onDrop }: ColumnProps) {
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    const taskId = e.dataTransfer.getData('taskId');
    onDrop(taskId, column.id);
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  return (
    <div 
      className="flex flex-col h-full min-w-[300px] max-w-[350px] bg-muted/30 rounded-xl border border-border/50"
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      <div className="p-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
            {column.title}
          </h2>
          <Badge variant="secondary" className="rounded-full px-2 py-0 text-[10px]">
            {tasks.length}
          </Badge>
        </div>
      </div>
      
      <ScrollArea className="flex-1 px-3">
        <div className="pb-4 min-h-[150px]">
          <AnimatePresence mode="popLayout">
            {tasks.map((task) => (
              <div
                key={task.id}
                draggable
                onDragStart={(e) => handleDragStart(e, task.id)}
                className="cursor-grab active:cursor-grabbing"
              >
                <TaskCard
                  task={task}
                  onDelete={onDeleteTask}
                  onEdit={onEditTask}
                />
              </div>
            ))}
          </AnimatePresence>
          {tasks.length === 0 && (
            <div className="h-32 flex items-center justify-center border-2 border-dashed border-border/50 rounded-lg">
              <p className="text-xs text-muted-foreground italic">No tasks here</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
