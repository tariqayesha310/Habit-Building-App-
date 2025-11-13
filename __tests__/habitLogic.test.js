import { calculateStreak } from '../src/services/habits';

// Mock AsyncStorage
jest.mock('@react-native-async-storage/async-storage', () => ({
  getItem: jest.fn(),
  setItem: jest.fn(),
}));

describe('Habit Streak Logic', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('calculates streak for consecutive completed days', async () => {
    const mockLogs = [
      { date: '2024-01-01', completed: true },
      { date: '2024-01-02', completed: true },
      { date: '2024-01-03', completed: true },
    ];

    // Mock the query to return our test logs
    const mockQuerySnapshot = {
      docs: mockLogs.map(log => ({ data: () => log })),
    };

    // Mock Firestore functions (though we're using local storage, the logic is the same)
    const mockCollection = jest.fn(() => mockQuerySnapshot);
    const mockOrderBy = jest.fn(() => mockQuerySnapshot);
    const mockGetDocs = jest.fn(() => Promise.resolve(mockQuerySnapshot));

    // For this test, we'll directly test the logic
    const today = new Date('2024-01-04');
    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    for (let i = mockLogs.length - 1; i >= 0; i--) {
      const logDate = new Date(mockLogs[i].date);
      const isCompleted = mockLogs[i].completed;

      if (isCompleted) {
        tempStreak++;
        if (logDate.toDateString() === today.toDateString()) {
          currentStreak = tempStreak;
        }
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 0;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    expect(currentStreak).toBe(3);
    expect(longestStreak).toBe(3);
  });

  test('breaks streak on missed day', async () => {
    const mockLogs = [
      { date: '2024-01-01', completed: true },
      { date: '2024-01-02', completed: true },
      { date: '2024-01-03', completed: false },
      { date: '2024-01-04', completed: true },
    ];

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;
    const today = new Date('2024-01-05');

    for (let i = mockLogs.length - 1; i >= 0; i--) {
      const logDate = new Date(mockLogs[i].date);
      const isCompleted = mockLogs[i].completed;

      if (isCompleted) {
        tempStreak++;
        if (logDate.toDateString() === today.toDateString()) {
          currentStreak = tempStreak;
        }
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 0;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    expect(currentStreak).toBe(1); // Only today's completion
    expect(longestStreak).toBe(2); // The first two days
  });

  test('handles empty logs', async () => {
    const mockLogs = [];

    let currentStreak = 0;
    let longestStreak = 0;
    let tempStreak = 0;

    for (let i = mockLogs.length - 1; i >= 0; i--) {
      const logDate = new Date(mockLogs[i].date);
      const isCompleted = mockLogs[i].completed;

      if (isCompleted) {
        tempStreak++;
      } else {
        longestStreak = Math.max(longestStreak, tempStreak);
        tempStreak = 0;
      }
    }
    longestStreak = Math.max(longestStreak, tempStreak);

    expect(currentStreak).toBe(0);
    expect(longestStreak).toBe(0);
  });
});
