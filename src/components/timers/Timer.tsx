"use client";

import { useState, useEffect, useCallback, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Play, Pause, RotateCcw, Expand, TimerIcon } from "lucide-react";
import CircularProgress from './CircularProgress';
import FocusMode from '../focus/FocusMode';
import { useToast } from "@/components/ui/use-toast";
import PixelArtCherry from '../art/PixelArtCherry';

const POMODORO_TIME = 25 * 60;
const SHORT_BREAK_TIME = 5 * 60;
const LONG_BREAK_TIME = 15 * 60;

type TimerMode = 'pomodoro' | 'short-break' | 'long-break';

interface TimerProps {
  addStudyTime: (minutes: number) => void;
}

export default function Timer({ addStudyTime }: TimerProps) {
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [time, setTime] = useState(POMODORO_TIME);
  const [isActive, setIsActive] = useState(false);
  const [isFocusModeOpen, setIsFocusModeOpen] = useState(false);
  
  const initialTime = useRef(POMODORO_TIME);
  const { toast } = useToast();

  const handleModeChange = useCallback((newMode: string) => {
    setIsActive(false);
    const mode = newMode as TimerMode;
    setMode(mode);
    switch (mode) {
      case 'pomodoro':
        setTime(POMODORO_TIME);
        initialTime.current = POMODORO_TIME;
        break;
      case 'short-break':
        setTime(SHORT_BREAK_TIME);
        initialTime.current = SHORT_BREAK_TIME;
        break;
      case 'long-break':
        setTime(LONG_BREAK_TIME);
        initialTime.current = LONG_BREAK_TIME;
        break;
    }
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isActive && time > 0) {
      interval = setInterval(() => {
        setTime((prevTime) => prevTime - 1);
      }, 1000);
    } else if (time === 0) {
      if (mode === 'pomodoro') {
        const minutes = Math.floor(initialTime.current / 60);
        addStudyTime(minutes);
        toast({
          title: "Session complete!",
          description: `You've completed a ${minutes}-minute focus session. Time for a break!`,
        });
        handleModeChange('short-break');
      } else {
        toast({
          title: "Break's over!",
          description: "Time to get back to it.",
        });
        handleModeChange('pomodoro');
      }
      setIsActive(false);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, time, mode, addStudyTime, toast, handleModeChange]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    switch (mode) {
      case 'pomodoro':
        setTime(POMODORO_TIME);
        break;
      case 'short-break':
        setTime(SHORT_BREAK_TIME);
        break;
      case 'long-break':
        setTime(LONG_BREAK_TIME);
        break;
    }
  };

  const progress = ((initialTime.current - time) / initialTime.current) * 100;
  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  return (
    <>
      <Card className="h-full rounded-2xl shadow-lg transition-shadow hover:shadow-xl flex flex-col">
        <CardHeader>
           <CardTitle className="text-2xl font-bold font-headline text-foreground/90 flex items-center gap-2">
            <TimerIcon className="h-6 w-6 text-primary" />
            Study Timer
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center flex-1">
          <Tabs value={mode} onValueChange={handleModeChange} className="w-full max-w-md">
            <TabsList className="grid w-full grid-cols-3 rounded-xl p-1.5">
              <TabsTrigger value="pomodoro" className="rounded-lg">Pomodoro</TabsTrigger>
              <TabsTrigger value="short-break" className="rounded-lg">Short Break</TabsTrigger>
              <TabsTrigger value="long-break" className="rounded-lg">Long Break</TabsTrigger>
            </TabsList>
            <TabsContent value={mode} className="relative mt-8 flex items-center justify-center">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 scale-150">
                  <PixelArtCherry />
              </div>
              <CircularProgress progress={progress} />
              <div className="absolute flex flex-col items-center">
                <span className="text-6xl font-bold font-mono text-foreground tabular-nums">
                  {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                </span>
                <span className="text-muted-foreground uppercase tracking-widest text-sm">
                  {mode.replace('-', ' ')}
                </span>
              </div>
            </TabsContent>
          </Tabs>

          <div className="flex items-center gap-4 mt-8">
            <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full" onClick={resetTimer}>
              <RotateCcw className="h-6 w-6" />
            </Button>
            <Button size="icon" className="h-20 w-20 rounded-full shadow-lg" onClick={toggleTimer}>
              {isActive ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
            </Button>
            <Button variant="ghost" size="icon" className="h-14 w-14 rounded-full" onClick={() => setIsFocusModeOpen(true)}>
              <Expand className="h-6 w-6" />
            </Button>
          </div>
        </CardContent>
      </Card>
      <FocusMode isOpen={isFocusModeOpen} onClose={() => setIsFocusModeOpen(false)} time={time} mode={mode} />
    </>
  );
}
