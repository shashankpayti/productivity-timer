import { usePomodoro } from '@/hooks/usePomodoro';
import { TimerView } from '@/components/TimerView';
import { TaskList } from '@/components/TaskList';
import { StatsView } from '@/components/StatsView';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, ListTodo, BarChart3 } from 'lucide-react';

const Index = () => {
  const {
    mode, timeLeft, isRunning, pomodoroCount,
    sessions, tasks, activeTaskId,
    start, pause, reset, skip, switchMode,
    addTask, toggleTask, deleteTask, setActiveTaskId,
  } = usePomodoro();

  const activeTask = tasks.find(t => t.id === activeTaskId);

  return (
    <main className="flex min-h-screen flex-col items-center bg-background px-4">
      <div className="w-full max-w-xl pt-16 pb-8">
        <h1 className="mb-12 text-center text-lg font-medium tracking-wide text-muted-foreground">
          pomodoro
        </h1>

        <Tabs defaultValue="timer" className="w-full">
          <TabsList className="mx-auto mb-8 grid w-full max-w-xs grid-cols-3">
            <TabsTrigger value="timer" className="gap-1.5 text-xs">
              <Clock className="h-3.5 w-3.5" /> Timer
            </TabsTrigger>
            <TabsTrigger value="tasks" className="gap-1.5 text-xs">
              <ListTodo className="h-3.5 w-3.5" /> Tasks
            </TabsTrigger>
            <TabsTrigger value="stats" className="gap-1.5 text-xs">
              <BarChart3 className="h-3.5 w-3.5" /> Stats
            </TabsTrigger>
          </TabsList>

          <TabsContent value="timer">
            <TimerView
              mode={mode}
              timeLeft={timeLeft}
              isRunning={isRunning}
              pomodoroCount={pomodoroCount}
              activeTask={activeTask}
              onStart={start}
              onPause={pause}
              onReset={reset}
              onSkip={skip}
              onSwitchMode={switchMode}
            />
          </TabsContent>

          <TabsContent value="tasks">
            <TaskList
              tasks={tasks}
              activeTaskId={activeTaskId}
              onAdd={addTask}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onSetActive={setActiveTaskId}
            />
          </TabsContent>

          <TabsContent value="stats">
            <StatsView sessions={sessions} />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
};

export default Index;
