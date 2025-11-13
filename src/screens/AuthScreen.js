import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { anonymousSignIn } from '../services/auth';

export default function AuthScreen({ navigation }) {
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Automatically sign in anonymously when the screen loads
    handleAnonymousSignIn();
  }, []);

  const handleAnonymousSignIn = async () => {
    setLoading(true);
    try {
      await anonymousSignIn();
      // Navigation will be handled by auth state change
    } catch (error) {
      Alert.alert('Error', 'Failed to start the app. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Habit Tracker</Text>
      <Text style={styles.subtitle}>Build better habits, one day at a time</Text>
      <TouchableOpacity style={styles.button} onPress={handleAnonymousSignIn} disabled={loading}>
        <Text style={styles.buttonText}>{loading ? 'Starting...' : 'Get Started'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 10,
    color: '#007AFF',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    color: '#666',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
