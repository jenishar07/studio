"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import type { Task } from '@/types';

interface AddTodoFormProps {
  onAddTask: (newTask: Task) => void;
}

export default function AddTodoForm({ onAddTask }: AddTodoFormProps) {
  const [taskText, setTaskText] = useState('');
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (taskText.trim() === '') {
      toast({
        title: "Oops!",
        description: "Task can't be empty.",
        variant: "destructive",
      });
      return;
    }
    const today = new Date().toISOString().split('T')[0];
    const newTask: Task = {
      id: `${today}-${Date.now()}`,
      text: taskText,
      completed: false,
      priority: 'medium',
    };
    onAddTask(newTask);
    setTaskText('');
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <Input
        type="text"
        value={taskText}
        onChange={(e) => setTaskText(e.target.value)}
        placeholder="Add a new task..."
        className="rounded-lg bg-card"
      />
      <Button type="submit" size="icon" className="rounded-lg flex-shrink-0">
        <Plus className="h-5 w-5" />
      </Button>
    </form>
  );
}
