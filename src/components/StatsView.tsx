import { useMemo } from 'react';
import { Session } from '@/types/pomodoro';
import { Card, CardContent } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { BarChart, Bar, XAxis, YAxis } from 'recharts';
import { startOfDay, subDays, format, isAfter, isSameDay } from 'date-fns';

interface StatsViewProps {
  sessions: Session[];
}

export function StatsView({ sessions }: StatsViewProps) {
  const workSessions = sessions.filter(s => s.mode === 'work');
  const today = startOfDay(new Date());

  const todaysSessions = workSessions.filter(s => isSameDay(new Date(s.completedAt), today));
  const todayMinutes = Math.round(todaysSessions.reduce((sum, s) => sum + s.duration, 0) / 60);

  const totalMinutes = Math.round(workSessions.reduce((sum, s) => sum + s.duration, 0) / 60);
  const totalHours = (totalMinutes / 60).toFixed(1);

  // Streak
  let streak = 0;
  let checkDay = today;
  while (true) {
    const hasSession = workSessions.some(s => isSameDay(new Date(s.completedAt), checkDay));
    if (!hasSession && !isSameDay(checkDay, today)) break;
    if (hasSession) streak++;
    checkDay = subDays(checkDay, 1);
  }

  // Weekly chart data
  const weekData = useMemo(() => {
    return Array.from({ length: 7 }, (_, i) => {
      const day = subDays(today, 6 - i);
      const count = workSessions.filter(s => isSameDay(new Date(s.completedAt), day)).length;
      return { day: format(day, 'EEE'), pomodoros: count };
    });
  }, [workSessions]);

  const chartConfig = {
    pomodoros: { label: 'Pomodoros', color: 'hsl(var(--foreground) / 0.3)' },
  };

  return (
    <div className="mx-auto max-w-lg space-y-8 py-8">
      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: "Today's Pomodoros", value: todaysSessions.length },
          { label: 'Focus Today', value: `${todayMinutes}m` },
          { label: 'Total Sessions', value: workSessions.length },
          { label: 'Total Focus', value: `${totalHours}h` },
        ].map(card => (
          <Card key={card.label} className="border-none bg-muted/50">
            <CardContent className="p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{card.label}</p>
              <p className="mt-1 text-2xl font-light text-foreground">{card.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Streak */}
      <div className="text-center">
        <p className="text-sm text-muted-foreground">Current streak</p>
        <p className="text-3xl font-light text-foreground">{streak} {streak === 1 ? 'day' : 'days'}</p>
      </div>

      {/* Weekly chart */}
      <div>
        <p className="mb-4 text-sm font-medium text-muted-foreground">This Week</p>
        <ChartContainer config={chartConfig} className="h-48 w-full">
          <BarChart data={weekData}>
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
            <YAxis allowDecimals={false} axisLine={false} tickLine={false} tick={{ fontSize: 12 }} width={24} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="pomodoros" fill="var(--color-pomodoros)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </div>
    </div>
  );
}
