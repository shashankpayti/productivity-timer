# Pomodoro Timer App
access:https://productivity-timerminimalist.vercel.app/

A minimal, distraction-free Pomodoro timer designed for focused work sessions.  
Built with a clean interface, neutral color palette, and thoughtful spacing to keep attention on what matters — getting work done.

---

## Overview

This application helps users manage focused work sessions using the Pomodoro Technique:

- 25-minute focused work sessions  
- 5-minute short breaks  
- 15-minute long breaks after every 4 sessions  

It also includes task tracking and session statistics to monitor productivity over time.

---

## Features

### 1. Timer
- Circular / arc-based visual timer
- Work, Short Break, and Long Break modes
- Start / Pause control
- Reset current session
- Skip to next interval
- Pomodoro cycle indicator (4-session cycle tracking)
- Option to link an active task to the current session

### 2. Task Management
- Add new tasks
- Mark tasks as complete
- Delete tasks
- Track completed Pomodoros per task
- Select an active task for the current focus session
- Data persists using localStorage

### 3. Session Statistics
- Today's completed Pomodoros
- Total focus time (hours & minutes)
- Weekly productivity bar chart
- Total sessions completed
- Current streak tracking
- All stats stored locally in the browser

---

## Design Philosophy

- Minimal and distraction-free interface  
- Muted gray and neutral color palette  
- Generous whitespace for clarity  
- Clean sans-serif typography  
- Smooth, subtle UI transitions  
- Single-page layout with tab-based navigation  

The goal is to create a calm environment that encourages deep focus.

---

## Tech Stack

- Vite – Fast development build tool
- React – UI component architecture
- TypeScript – Type safety and scalability
- Tailwind CSS – Utility-first styling
- shadcn/ui – Accessible and customizable UI components
- Recharts – Weekly productivity visualization
- localS
