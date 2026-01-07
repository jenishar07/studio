"use client"

import { useMemo } from "react"
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Progress, Task } from "@/types"
import { format, subDays } from "date-fns"

interface ProgressTrackerProps {
  progress: Progress[];
  tasks: Task[];
}

export default function ProgressTracker({ progress, tasks }: ProgressTrackerProps) {
  const chartData = useMemo(() => {
    const last7Days = Array.from({ length: 7 }, (_, i) => subDays(new Date(), i));
    return last7Days.map(day => {
      const dateStr = format(day, 'yyyy-MM-dd');
      const dayProgress = progress.find(p => p.date === dateStr);
      const dayTasks = tasks.filter(t => t.completed && t.id.startsWith(dateStr));
      
      return {
        name: format(day, 'EEE'),
        date: dateStr,
        studyMinutes: dayProgress?.studyMinutes || 0,
        tasksCompleted: dayTasks.length,
      }
    }).reverse();
  }, [progress, tasks]);

  const totalStudyTime = useMemo(() => progress.reduce((acc, p) => acc + p.studyMinutes, 0), [progress]);
  const totalTasksCompleted = useMemo(() => tasks.filter(t => t.completed).length, [tasks]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="md:col-span-2">
        <h3 className="text-lg font-semibold mb-2 text-foreground/80">Last 7 Days Activity</h3>
        <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                  tickFormatter={(value) => `${value}m`}
                />
                <Tooltip
                    contentStyle={{
                        background: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "var(--radius)",
                    }}
                    labelStyle={{
                        color: "hsl(var(--foreground))"
                    }}
                    cursor={{ fill: "hsl(var(--accent))", radius: "var(--radius)" }}
                />
                <Bar dataKey="studyMinutes" name="Study Minutes" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
        </div>
      </div>
      <div className="space-y-4">
        <Card className="bg-secondary/50 rounded-xl border-none">
          <CardHeader className="pb-2">
            <CardDescription>Total Study Time</CardDescription>
            <CardTitle className="text-4xl font-bold text-primary">
              {Math.floor(totalStudyTime / 60)}h {totalStudyTime % 60}m
            </CardTitle>
          </CardHeader>
        </Card>
        <Card className="bg-secondary/50 rounded-xl border-none">
          <CardHeader className="pb-2">
            <CardDescription>Total Tasks Completed</CardDescription>
            <CardTitle className="text-4xl font-bold text-primary">{totalTasksCompleted}</CardTitle>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
