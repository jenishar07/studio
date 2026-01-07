
"use client";

import { useState, useEffect, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Timer from "@/components/timers/Timer";
import TodoList from "@/components/todo/TodoList";
import ProgressTracker from "@/components/progress/ProgressTracker";
import MotivationalQuote from "@/components/MotivationalQuote";
import type { Task, Progress } from "@/types";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { BarChart2, Glasses, Pencil, Heart, Cat, Notebook } from "lucide-react";
import BowIcon from "@/components/art/BowIcon";

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [progress, setProgress] = useLocalStorage<Progress[]>("progress", []);
  const [key, setKey] = useState(0); // Used to force-remount quote component
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);


  const today = new Date().toISOString().split("T")[0];

  const addStudyTime = useCallback((minutes: number) => {
    setProgress((prevProgress) => {
      const todayProgress = prevProgress.find((p) => p.date === today);
      if (todayProgress) {
        return prevProgress.map((p) =>
          p.date === today
            ? { ...p, studyMinutes: p.studyMinutes + minutes }
            : p
        );
      } else {
        return [...prevProgress, { date: today, studyMinutes: minutes }];
      }
    });
  }, [setProgress, today]);
  
  const completedTasksCount = tasks.filter(task => task.completed).length;

  // Trigger for motivational quote
  useEffect(() => {
    // Re-trigger quote when all tasks are completed
    if (tasks.length > 0 && tasks.every(t => t.completed)) {
      setKey(prev => prev + 1);
    }
  }, [tasks]);

  if (!isMounted) {
    return null;
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background relative overflow-hidden">
      {/* Floating Icons */}
      <div className="absolute top-20 right-1/4 opacity-70 animate-float-fast">
        <Pencil className="w-20 h-20 text-primary transform -rotate-12" />
      </div>
      <div className="absolute bottom-1/4 left-10 opacity-70 animate-float-slow">
        <Heart className="w-16 h-16 text-primary/80 transform rotate-6" fill="hsl(var(--primary))" />
      </div>
      <div className="absolute bottom-16 right-16 opacity-80 animate-float-fast animation-delay-1000">
        <Cat className="w-20 h-20 text-primary transform -rotate-6" />
      </div>
      <div className="absolute top-1/3 right-10 opacity-70 animate-float-slow animation-delay-2000">
        <Notebook className="w-20 h-20 text-primary transform rotate-12" />
      </div>
      <div className="absolute top-16 left-16 opacity-80 animate-float-fast">
        <BowIcon className="w-20 h-20 text-primary/90 transform -rotate-6" />
      </div>
      <div className="absolute bottom-24 left-1/3 opacity-70 animate-float-slow animation-delay-1500">
        <Glasses className="w-24 h-24 text-primary transform rotate-12" />
      </div>

      <Header />
      <main className="flex flex-1 flex-col gap-8 p-4 md:p-8 lg:p-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <Timer addStudyTime={addStudyTime} />
          </div>
          <div className="space-y-8">
            <TodoList tasks={tasks} setTasks={setTasks} />
            <MotivationalQuote key={key} context={`The user has completed ${completedTasksCount} tasks and studied for ${progress.find(p=>p.date === today)?.studyMinutes || 0} minutes today.`} />
          </div>
        </div>
        <Card className="rounded-2xl shadow-lg transition-shadow hover:shadow-xl">
          <CardContent className="p-6">
            <h2 className="mb-4 text-2xl font-bold font-headline text-foreground/90 flex items-center gap-2">
              <BarChart2 className="h-6 w-6 text-primary" />
              Your Progress
            </h2>
            <ProgressTracker progress={progress} tasks={tasks} />
          </CardContent>
        </Card>
      </main>
      <footer className="p-4 text-center text-muted-foreground">
        <p>Stay focused with Fously.</p>
      </footer>
    </div>
  );
}
