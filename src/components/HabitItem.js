import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { format } from 'date-fns';

export default function HabitItem({ habit, onComplete, onPress }) {
  const today = format(new Date(), 'yyyy-MM-dd');
  const isCompletedToday = habit.logs && habit.logs[today]?.completed;

  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.title}>{habit.title}</Text>
        <Text style={styles.streak}>Current Streak: {habit.streak?.current || 0}</Text>
        <Text style={styles.frequency}>
          {habit.frequency ? habit.frequency.join(', ') : 'Daily'}
        </Text>
      </View>
      <TouchableOpacity
        style={[styles.checkbox, isCompletedToday && styles.checkboxCompleted]}
        onPress={() => onComplete(habit.id, !isCompletedToday)}
      >
        {isCompletedToday && <Text style={styles.checkmark}>✓</Text>}
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    padding: 20,
    marginBottom: 10,
    borderRadius: 8,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  streak: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  frequency: {
    fontSize: 12,
    color: '#999',
  },
  checkbox: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: '#007AFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxCompleted: {
    backgroundColor: '#007AFF',
  },
  checkmark: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
