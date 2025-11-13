import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { createHabit } from '../services/habits';

const daysOfWeek = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function AddHabitScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState([]);
  const [goal, setGoal] = useState('');
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(false);

  const toggleDay = (day) => {
    if (frequency.includes(day)) {
      setFrequency(frequency.filter(d => d !== day));
    } else {
      setFrequency([...frequency, day]);
    }
  };

  const handleSubmit = async () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a habit title');
      return;
    }

    setLoading(true);
    try {
      const habitData = {
        title: title.trim(),
        frequency: frequency.length > 0 ? frequency : null, // null means daily
        goal: goal.trim() || null,
        reminders: reminders.filter(r => r.trim()),
        color: '#007AFF', // Default color
      };

      console.log('Creating habit with data:', habitData);
      const habitId = await createHabit(habitData);
      console.log('Habit created with ID:', habitId);

      Alert.alert('Success', 'Habit created successfully!', [
        { text: 'OK', onPress: () => navigation.goBack() }
      ]);
    } catch (error) {
      console.error('Error creating habit:', error);
      Alert.alert('Error', 'Failed to create habit: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Create New Habit</Text>

      <Text style={styles.label}>Habit Title</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., Drink water"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Frequency</Text>
      <Text style={styles.subLabel}>Select days (leave empty for daily)</Text>
      <View style={styles.daysContainer}>
        {daysOfWeek.map(day => (
          <TouchableOpacity
            key={day}
            style={[styles.dayButton, frequency.includes(day) && styles.dayButtonSelected]}
            onPress={() => toggleDay(day)}
          >
            <Text style={[styles.dayText, frequency.includes(day) && styles.dayTextSelected]}>
              {day}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <Text style={styles.label}>Goal (optional)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g., 8 glasses per day"
        value={goal}
        onChangeText={setGoal}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Creating...' : 'Create Habit'}</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
    textAlign: 'center',
  },
  label: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    marginTop: 20,
  },
  subLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    borderRadius: 8,
    backgroundColor: 'white',
    fontSize: 16,
  },
  daysContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 20,
  },
  dayButton: {
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: 8,
    marginBottom: 8,
  },
  dayButtonSelected: {
    backgroundColor: '#007AFF',
  },
  dayText: {
    color: '#007AFF',
    fontSize: 14,
  },
  dayTextSelected: {
    color: 'white',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
