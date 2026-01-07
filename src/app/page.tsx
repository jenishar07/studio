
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
import { BarChart2 } from "lucide-react";
import PixelArtPencil from "@/components/art/PixelArtPencil";
import PixelArtBook from "@/components/art/PixelArtBook";
import PixelArtPottedPlant from "@/components/art/PixelArtPottedPlant";
import PixelArtHeart from "@/components/art/PixelArtHeart";

export default function Home() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);
  const [progress, setProgress] = useLocalStorage<Progress[]>("progress", []);
  const [key, setKey] = useState(0); // Used to force-remount quote component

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

  return (
    <div className="flex min-h-screen w-full flex-col bg-background relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 opacity-80 animate-float-slow">
        <PixelArtPencil className="w-24 h-24 transform -rotate-12" />
      </div>
       <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 opacity-80 animate-float-fast">
        <PixelArtBook className="w-32 h-32 transform rotate-12" />
      </div>
      <div className="absolute top-16 right-24 opacity-80 animate-float-slow animation-delay-2000">
        <PixelArtPottedPlant className="w-28 h-28 transform -rotate-6" />
      </div>
      <div className="absolute bottom-16 left-24 opacity-80 animate-float-fast animation-delay-1000">
        <PixelArtHeart className="w-20 h-20 transform rotate-6" />
      </div>
      <div className="absolute bottom-24 left-1/3 opacity-80 animate-float-slow animation-delay-1500">
        <PixelArtPencil className="w-20 h-20 transform rotate-45" />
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
