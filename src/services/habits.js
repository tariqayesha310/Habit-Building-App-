import { saveHabits, loadHabits, saveHabitLogs, loadHabitLogs } from './storage';
import { format, startOfDay, isToday, differenceInDays, parseISO } from 'date-fns';

export const createHabit = async (habitData) => {
  console.log('createHabit called with:', habitData);
  const habits = await loadHabits();
  console.log('Current habits loaded:', habits);
  const newHabit = {
    id: Date.now().toString(),
    ...habitData,
    startDate: new Date().toISOString(),
    streak: { current: 0, longest: 0 },
    createdAt: new Date().toISOString(),
  };
  console.log('New habit to create:', newHabit);
  habits.push(newHabit);
  console.log('Habits array after push:', habits);
  await saveHabits(habits);
  console.log('Habit created successfully with ID:', newHabit.id);
  return newHabit.id;
};

export const getHabits = async () => {
  return await loadHabits();
};

export const updateHabit = async (habitId, updates) => {
  const habits = await loadHabits();
  const index = habits.findIndex(h => h.id === habitId);
  if (index !== -1) {
    habits[index] = { ...habits[index], ...updates };
    await saveHabits(habits);
  }
};

export const deleteHabit = async (habitId) => {
  const habits = await loadHabits();
  const filteredHabits = habits.filter(h => h.id !== habitId);
  await saveHabits(filteredHabits);
};

export const logCompletion = async (habitId, date, completed, note = '') => {
  const logs = await loadHabitLogs(habitId);
  const dateStr = format(startOfDay(date), 'yyyy-MM-dd');

  const existingLogIndex = logs.findIndex(log => log.date === dateStr);
  if (existingLogIndex !== -1) {
    logs[existingLogIndex] = { date: dateStr, completed, note, timestamp: new Date().toISOString() };
  } else {
    logs.push({ date: dateStr, completed, note, timestamp: new Date().toISOString() });
  }

  await saveHabitLogs(habitId, logs);
};

export const getHabitLogs = async (habitId, startDate, endDate) => {
  const logs = await loadHabitLogs(habitId);
  return logs.filter(log =>
    log.date >= format(startDate, 'yyyy-MM-dd') &&
    log.date <= format(endDate, 'yyyy-MM-dd')
  );
};

export const calculateStreak = async (habitId) => {
  const logs = await loadHabitLogs(habitId);
  logs.sort((a, b) => new Date(b.date) - new Date(a.date));

  let currentStreak = 0;
  let longestStreak = 0;
  let tempStreak = 0;

  const today = startOfDay(new Date());
  const yesterday = startOfDay(new Date(Date.now() - 86400000));

  for (let i = 0; i < logs.length; i++) {
    const logDate = parseISO(logs[i].date);
    const isCompleted = logs[i].completed;

    if (isCompleted) {
      tempStreak++;
      if (isToday(logDate) || (differenceInDays(today, logDate) === 1 && currentStreak === 0)) {
        currentStreak = tempStreak;
      }
    } else {
      longestStreak = Math.max(longestStreak, tempStreak);
      tempStreak = 0;
    }
  }
  longestStreak = Math.max(longestStreak, tempStreak);

  return { current: currentStreak, longest: longestStreak };
};

export const updateStreak = async (habitId) => {
  const streak = await calculateStreak(habitId);
  await updateHabit(habitId, { streak });
};
