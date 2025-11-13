import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { getHabitLogs, updateHabit, deleteHabit } from '../services/habits';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameDay } from 'date-fns';

export default function HabitDetailScreen({ route, navigation }) {
  const { habit } = route.params;
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    try {
      const startDate = startOfMonth(new Date());
      const endDate = endOfMonth(new Date());
      const habitLogs = await getHabitLogs(habit.id, startDate, endDate);
      setLogs(habitLogs);
    } catch (error) {
      Alert.alert('Error', 'Failed to load habit logs');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    Alert.alert(
      'Delete Habit',
      'Are you sure you want to delete this habit?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              await deleteHabit(habit.id);
              navigation.goBack();
            } catch (error) {
              Alert.alert('Error', 'Failed to delete habit');
            }
          },
        },
      ]
    );
  };

  const renderCalendar = () => {
    const startDate = startOfMonth(new Date());
    const endDate = endOfMonth(new Date());
    const days = eachDayOfInterval({ start: startDate, end: endDate });

    return (
      <View style={styles.calendar}>
        {days.map(day => {
          const log = logs.find(l => isSameDay(parseISO(l.date), day));
          const isCompleted = log?.completed;
          return (
            <View key={day.toISOString()} style={styles.day}>
              <Text style={styles.dayText}>{format(day, 'd')}</Text>
              <View style={[styles.dayIndicator, isCompleted && styles.dayCompleted]} />
            </View>
          );
        })}
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{habit.title}</Text>
        <TouchableOpacity onPress={handleDelete}>
          <Text style={styles.deleteText}>Delete</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{habit.streak?.current || 0}</Text>
          <Text style={styles.statLabel}>Current Streak</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{habit.streak?.longest || 0}</Text>
          <Text style={styles.statLabel}>Longest Streak</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>This Month</Text>
      {renderCalendar()}

      <TouchableOpacity
        style={styles.editButton}
        onPress={() => navigation.navigate('EditHabit', { habit })}
      >
        <Text style={styles.editButtonText}>Edit Habit</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  deleteText: {
    color: 'red',
    fontSize: 16,
  },
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    padding: 20,
    backgroundColor: 'white',
    marginBottom: 20,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    paddingHorizontal: 20,
    marginBottom: 10,
  },
  calendar: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 20,
    backgroundColor: 'white',
    marginHorizontal: 20,
    borderRadius: 8,
  },
  day: {
    width: '14.28%',
    alignItems: 'center',
    marginBottom: 10,
  },
  dayText: {
    fontSize: 16,
    marginBottom: 5,
  },
  dayIndicator: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#eee',
  },
  dayCompleted: {
    backgroundColor: '#007AFF',
  },
  editButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    margin: 20,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
