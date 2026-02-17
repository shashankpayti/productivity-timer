import { TimerMode, MODE_LABELS, TIMER_DURATIONS } from '@/types/pomodoro';
import { Task } from '@/types/pomodoro';
import { Button } from '@/components/ui/button';
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react';

interface TimerViewProps {
  mode: TimerMode;
  timeLeft: number;
  isRunning: boolean;
  pomodoroCount: number;
  activeTask: Task | undefined;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
  onSkip: () => void;
  onSwitchMode: (mode: TimerMode) => void;
}

export function TimerView({
  mode, timeLeft, isRunning, pomodoroCount,
  activeTask, onStart, onPause, onReset, onSkip, onSwitchMode,
}: TimerViewProps) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const totalTime = TIMER_DURATIONS[mode];
  const progress = ((totalTime - timeLeft) / totalTime) * 100;
  const circumference = 2 * Math.PI * 140;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-10 py-8">
      {/* Mode selector */}
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        {(['work', 'shortBreak', 'longBreak'] as TimerMode[]).map(m => (
          <button
            key={m}
            onClick={() => onSwitchMode(m)}
            className={`rounded-md px-4 py-2 text-sm font-medium transition-all ${
              mode === m
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {MODE_LABELS[m]}
          </button>
        ))}
      </div>

      {/* Timer circle */}
      <div className="relative flex items-center justify-center">
        <svg width="320" height="320" viewBox="0 0 320 320" className="-rotate-90">
          <circle
            cx="160" cy="160" r="140"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="6"
          />
          <circle
            cx="160" cy="160" r="140"
            fill="none"
            stroke="hsl(var(--foreground) / 0.25)"
            strokeWidth="6"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute flex flex-col items-center gap-2">
          <span className="text-7xl font-extralight tracking-tight text-foreground tabular-nums">
            {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
          </span>
          <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
            {MODE_LABELS[mode]}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" onClick={onReset} className="h-12 w-12 rounded-full">
          <RotateCcw className="h-5 w-5" />
        </Button>
        <Button
          onClick={isRunning ? onPause : onStart}
          className="h-14 w-14 rounded-full"
          size="icon"
        >
          {isRunning ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 ml-0.5" />}
        </Button>
        <Button variant="ghost" size="icon" onClick={onSkip} className="h-12 w-12 rounded-full">
          <SkipForward className="h-5 w-5" />
        </Button>
      </div>

      {/* Pomodoro dots */}
      <div className="flex items-center gap-3">
        {[0, 1, 2, 3].map(i => (
          <div
            key={i}
            className={`h-2.5 w-2.5 rounded-full transition-colors ${
              i < (pomodoroCount % 4) ? 'bg-foreground/60' : 'bg-muted-foreground/20'
            }`}
          />
        ))}
      </div>

      {/* Active task */}
      {activeTask && (
        <p className="text-sm text-muted-foreground">
          Working on: <span className="font-medium text-foreground">{activeTask.title}</span>
        </p>
      )}
    </div>
  );
}
