import { useState } from 'react';
import { Task } from '@/types/pomodoro';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Plus, Trash2, Timer } from 'lucide-react';

interface TaskListProps {
  tasks: Task[];
  activeTaskId: string | null;
  onAdd: (title: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onSetActive: (id: string | null) => void;
}

export function TaskList({ tasks, activeTaskId, onAdd, onToggle, onDelete, onSetActive }: TaskListProps) {
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (!input.trim()) return;
    onAdd(input.trim());
    setInput('');
  };

  return (
    <div className="mx-auto max-w-lg space-y-6 py-8">
      {/* Add task */}
      <div className="flex gap-2">
        <Input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          placeholder="Add a task..."
          className="bg-background"
        />
        <Button onClick={handleAdd} size="icon" variant="secondary">
          <Plus className="h-4 w-4" />
        </Button>
      </div>

      {/* Task list */}
      <div className="space-y-1">
        {tasks.length === 0 && (
          <p className="py-12 text-center text-sm text-muted-foreground">
            No tasks yet. Add one above to get started.
          </p>
        )}
        {tasks.map(task => (
          <div
            key={task.id}
            className={`group flex items-center gap-3 rounded-lg px-3 py-3 transition-colors ${
              activeTaskId === task.id ? 'bg-muted' : 'hover:bg-muted/50'
            }`}
          >
            <Checkbox
              checked={task.completed}
              onCheckedChange={() => onToggle(task.id)}
            />
            <span className={`flex-1 text-sm ${task.completed ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
              {task.title}
            </span>
            <span className="text-xs text-muted-foreground tabular-nums">
              {task.pomodorosCompleted} 🍅
            </span>
            <Button
              variant="ghost"
              size="icon"
              className={`h-8 w-8 ${activeTaskId === task.id ? 'text-foreground' : 'text-muted-foreground'}`}
              onClick={() => onSetActive(activeTaskId === task.id ? null : task.id)}
            >
              <Timer className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
              onClick={() => onDelete(task.id)}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
