import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';

export const WorkingIcons: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>✅ Icônes qui fonctionnent avec Expo</Text>
      
      <View style={styles.iconRow}>
        <Text style={styles.label}>Ionicons:</Text>
        <Ionicons name="home" size={24} color="blue" />
        <Ionicons name="settings" size={24} color="green" />
        <Ionicons name="bulb" size={24} color="orange" />
        <Ionicons name="power" size={24} color="red" />
        <Ionicons name="sunny" size={24} color="yellow" />
        <Ionicons name="moon" size={24} color="purple" />
        <Ionicons name="grid" size={24} color="brown" />
        <Ionicons name="flash" size={24} color="pink" />
      </View>
      
      <View style={styles.iconRow}>
        <Text style={styles.label}>FontAwesome5:</Text>
        <FontAwesome5 name="home" size={24} color="blue" />
        <FontAwesome5 name="couch" size={24} color="green" />
        <FontAwesome5 name="bed" size={24} color="orange" />
        <FontAwesome5 name="utensils" size={24} color="red" />
        <FontAwesome5 name="bath" size={24} color="purple" />
        <FontAwesome5 name="briefcase" size={24} color="brown" />
        <FontAwesome5 name="door-open" size={24} color="gray" />
        <FontAwesome5 name="lightbulb" size={24} color="yellow" />
      </View>
      
      <Text style={styles.note}>
        💡 Si ces icônes s'affichent, le problème est résolu !
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#f0f0f0',
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#2e7d32',
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    flexWrap: 'wrap',
    gap: 10,
  },
  label: {
    width: 100,
    fontSize: 14,
    fontWeight: '600',
    marginRight: 10,
  },
  note: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 20,
    padding: 15,
    backgroundColor: '#e8f5e8',
    borderRadius: 8,
    color: '#2e7d32',
  },
});
