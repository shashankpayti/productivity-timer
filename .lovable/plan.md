

# Pomodoro Timer App

A minimal, clean pomodoro timer with muted/neutral colors, generous whitespace, and simple typography.

---

## Pages & Layout

### Single-page app with three sections accessible via subtle tabs:
1. **Timer** (main view)
2. **Tasks**
3. **Stats**

---

## 1. Timer View
- Large, centered circular or arc-based timer display showing minutes and seconds
- Clean labels indicating current mode: **Work** (25 min), **Short Break** (5 min), **Long Break** (15 min)
- Three buttons: **Start / Pause**, **Reset**, and **Skip** (to next interval)
- Subtle indicator showing which pomodoro you're on (e.g., dots: ● ● ○ ○ — 2 of 4 before long break)
- Optional: link a task from the task list to the current session

## 2. Task List
- Simple list where you can add, check off, and delete tasks
- Each task shows how many pomodoros have been completed against it
- Ability to select a task as the "active" task tied to the timer
- Clean input field at the top to add new tasks

## 3. Session Stats
- Today's completed pomodoros count and total focus time
- Weekly bar chart showing pomodoros per day (using recharts, already installed)
- Simple summary cards: total sessions, total focus hours, current streak

---

## Design Direction
- **Colors**: Muted grays, off-whites, and soft stone/slate tones — no vibrant or saturated colors
- **Typography**: Clean sans-serif, large timer numbers, understated labels
- **Spacing**: Generous whitespace, nothing feels crowded
- **Animations**: Gentle transitions on timer state changes

## Data Storage
- All data stored in browser **localStorage** (no backend needed)
- Tasks, session history, and settings persist across page refreshes

