"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Trash2 } from "lucide-react";
import type { Task } from "@/types";
import { cn } from "@/lib/utils";

interface TodoItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityVariant: { [key in Task['priority']]: 'default' | 'secondary' | 'destructive' } = {
    low: 'secondary',
    medium: 'default',
    high: 'destructive'
}

export default function TodoItem({ task, onToggle, onDelete }: TodoItemProps) {
  return (
    <div className="flex items-center p-3 rounded-lg hover:bg-accent transition-colors group">
      <Checkbox
        id={task.id}
        checked={task.completed}
        onCheckedChange={() => onToggle(task.id)}
        className="h-5 w-5 rounded-md"
      />
      <label
        htmlFor={task.id}
        className={cn(
          "ml-3 flex-1 text-sm text-foreground/90 transition-all",
          task.completed && "line-through text-muted-foreground"
        )}
      >
        {task.text}
      </label>
      <Badge variant={priorityVariant[task.priority]} className="capitalize mr-2 rounded-md">
        {task.priority}
      </Badge>
      <Button
        variant="ghost"
        size="icon"
        className="h-8 w-8 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
        onClick={() => onDelete(task.id)}
      >
        <Trash2 className="h-4 w-4 text-destructive" />
      </Button>
    </div>
  );
}
