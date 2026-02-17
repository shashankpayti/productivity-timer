import { useState, useEffect, useCallback, useRef } from 'react';
import { TimerMode, TIMER_DURATIONS, Session, Task } from '@/types/pomodoro';
import { useLocalStorage } from './useLocalStorage';

export function usePomodoro() {
  const [sessions, setSessions] = useLocalStorage<Session[]>('pomodoro-sessions', []);
  const [tasks, setTasks] = useLocalStorage<Task[]>('pomodoro-tasks', []);
  const [activeTaskId, setActiveTaskId] = useLocalStorage<string | null>('pomodoro-active-task', null);

  const [mode, setMode] = useState<TimerMode>('work');
  const [timeLeft, setTimeLeft] = useState(TIMER_DURATIONS.work);
  const [isRunning, setIsRunning] = useState(false);
  const [pomodoroCount, setPomodoroCount] = useState(0);

  const intervalRef = useRef<number | null>(null);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const completeSession = useCallback(() => {
    const session: Session = {
      id: crypto.randomUUID(),
      mode,
      completedAt: new Date().toISOString(),
      duration: TIMER_DURATIONS[mode],
      taskId: mode === 'work' ? (activeTaskId ?? undefined) : undefined,
    };
    setSessions(prev => [...prev, session]);

    if (mode === 'work') {
      if (activeTaskId) {
        setTasks(prev =>
          prev.map(t => t.id === activeTaskId ? { ...t, pomodorosCompleted: t.pomodorosCompleted + 1 } : t)
        );
      }
      const nextCount = pomodoroCount + 1;
      setPomodoroCount(nextCount);
      if (nextCount % 4 === 0) {
        setMode('longBreak');
        setTimeLeft(TIMER_DURATIONS.longBreak);
      } else {
        setMode('shortBreak');
        setTimeLeft(TIMER_DURATIONS.shortBreak);
      }
    } else {
      setMode('work');
      setTimeLeft(TIMER_DURATIONS.work);
    }
    setIsRunning(false);
    clearTimer();
  }, [mode, pomodoroCount, activeTaskId, setSessions, setTasks, clearTimer]);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = window.setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            completeSession();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return clearTimer;
  }, [isRunning, completeSession, clearTimer]);

  const start = () => setIsRunning(true);
  const pause = () => { setIsRunning(false); clearTimer(); };
  const reset = () => { setIsRunning(false); clearTimer(); setTimeLeft(TIMER_DURATIONS[mode]); };
  const skip = () => completeSession();

  const switchMode = (newMode: TimerMode) => {
    setIsRunning(false);
    clearTimer();
    setMode(newMode);
    setTimeLeft(TIMER_DURATIONS[newMode]);
  };

  const addTask = (title: string) => {
    const task: Task = {
      id: crypto.randomUUID(),
      title,
      completed: false,
      pomodorosCompleted: 0,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [...prev, task]);
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(t => t.id !== id));
    if (activeTaskId === id) setActiveTaskId(null);
  };

  return {
    mode, timeLeft, isRunning, pomodoroCount,
    sessions, tasks, activeTaskId,
    start, pause, reset, skip, switchMode,
    addTask, toggleTask, deleteTask, setActiveTaskId,
  };
}
