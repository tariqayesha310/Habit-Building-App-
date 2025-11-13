import AsyncStorage from '@react-native-async-storage/async-storage';

const HABITS_KEY = 'habits';
const LOGS_KEY_PREFIX = 'logs_';

export const saveHabits = async (habits) => {
  try {
    console.log('Saving habits:', habits);
    await AsyncStorage.setItem(HABITS_KEY, JSON.stringify(habits));
    console.log('Habits saved successfully');
  } catch (error) {
    console.error('Error saving habits:', error);
    throw error;
  }
};

export const loadHabits = async () => {
  try {
    const habits = await AsyncStorage.getItem(HABITS_KEY);
    return habits ? JSON.parse(habits) : [];
  } catch (error) {
    console.error('Error loading habits:', error);
    return [];
  }
};

export const saveHabitLogs = async (habitId, logs) => {
  try {
    const key = LOGS_KEY_PREFIX + habitId;
    await AsyncStorage.setItem(key, JSON.stringify(logs));
  } catch (error) {
    console.error('Error saving habit logs:', error);
  }
};

export const loadHabitLogs = async (habitId) => {
  try {
    const key = LOGS_KEY_PREFIX + habitId;
    const logs = await AsyncStorage.getItem(key);
    return logs ? JSON.parse(logs) : [];
  } catch (error) {
    console.error('Error loading habit logs:', error);
    return [];
  }
};

export const clearAllData = async () => {
  try {
    const keys = await AsyncStorage.getAllKeys();
    const habitKeys = keys.filter(key => key.startsWith(LOGS_KEY_PREFIX) || key === HABITS_KEY);
    await AsyncStorage.multiRemove(habitKeys);
  } catch (error) {
    console.error('Error clearing data:', error);
  }
};
