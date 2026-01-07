"use client";

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CloudRain, Trees, Coffee, Waves, X } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface FocusModeProps {
  isOpen: boolean;
  onClose: () => void;
  time: number;
  mode: string;
}

const soundscapes = [
  { id: 'rain', name: 'Gentle Rain', icon: CloudRain },
  { id: 'forest', name: 'Forest Ambience', icon: Trees },
  { id: 'cafe', name: 'Cozy Cafe', icon: Coffee },
  { id: 'waves', name: 'Ocean Waves', icon: Waves },
];

export default function FocusMode({ isOpen, onClose, time, mode }: FocusModeProps) {
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const { toast } = useToast();

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  
  const handleSoundClick = (soundId: string, soundName: string) => {
    setActiveSound(prev => {
        const newSound = prev === soundId ? null : soundId;
        toast({
            title: newSound ? `Playing: ${soundName}` : 'Sound stopped',
            description: "Sound feature is illustrative in this version.",
            duration: 3000
        });
        return newSound;
    });
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-full w-full h-full max-h-full flex flex-col bg-background/95 backdrop-blur-sm border-none shadow-none">
        <DialogHeader className="absolute top-4 right-4 z-10">
           <Button variant="ghost" size="icon" onClick={onClose} className="rounded-full">
            <X className="h-6 w-6" />
           </Button>
        </DialogHeader>
        <div className="flex flex-col items-center justify-center flex-1 text-center">
            <p className="text-2xl font-semibold text-primary capitalize mb-4">{mode.replace('-', ' ')}</p>
            <h1 className="text-8xl md:text-9xl font-bold font-mono text-foreground tabular-nums">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </h1>
        </div>
        <DialogFooter className="justify-center items-center gap-2 mb-8">
            <p className="text-sm text-muted-foreground mr-4">Calm Sounds:</p>
            {soundscapes.map(sound => (
                <Button 
                    key={sound.id}
                    variant={activeSound === sound.id ? 'secondary' : 'ghost'} 
                    size="icon" 
                    className="rounded-full h-12 w-12"
                    onClick={() => handleSoundClick(sound.id, sound.name)}
                    aria-label={`Play ${sound.name} sound`}
                >
                    <sound.icon className="h-6 w-6" />
                </Button>
            ))}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
