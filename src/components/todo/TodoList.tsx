"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import AddTodoForm from './AddTodoForm';
import TodoItem from './TodoItem';
import type { Task } from '@/types';
import { ListTodo } from 'lucide-react';
import { Button } from '../ui/button';
import PixelArtCherry from '../art/PixelArtCherry';

interface TodoListProps {
  tasks: Task[];
  setTasks: React.Dispatch<React.SetStateAction<Task[]>>;
}

export default function TodoList({ tasks, setTasks }: TodoListProps) {
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  const handleAddTask = (newTask: Task) => {
    setTasks(prev => [...prev, newTask]);
  };

  const handleToggleTask = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const handleDeleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };
  
  const clearCompleted = () => {
    setTasks(prev => prev.filter(task => !task.completed));
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const activeTasksCount = tasks.filter(t => !t.completed).length;

  return (
    <Card className="rounded-2xl shadow-lg transition-shadow hover:shadow-xl flex flex-col h-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center justify-between">
            <span className="flex items-center gap-2">
                <ListTodo className="h-5 w-5 text-primary" />
                To-Do List
            </span>
            <span className="text-sm font-medium text-muted-foreground">{activeTasksCount} active</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col gap-4">
        <AddTodoForm onAddTask={handleAddTask} />
        <ScrollArea className="flex-1 -mx-4">
          <div className="px-4">
            {filteredTasks.length > 0 ? (
                filteredTasks.map(task => (
                <TodoItem 
                    key={task.id} 
                    task={task} 
                    onToggle={handleToggleTask} 
                    onDelete={handleDeleteTask} 
                />
                ))
            ) : (
                <div className="text-center text-muted-foreground p-8 flex flex-col items-center gap-4">
                    <div className="scale-150">
                      <PixelArtCherry />
                    </div>
                    <p className="mt-2">All tasks done! Great job!</p>
                </div>
            )}
          </div>
        </ScrollArea>
      </CardContent>
      {tasks.some(t => t.completed) && (
        <CardFooter>
            <Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={clearCompleted}>
                Clear Completed Tasks
            </Button>
        </CardFooter>
      )}
    </Card>
  );
}
