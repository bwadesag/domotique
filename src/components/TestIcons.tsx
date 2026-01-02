import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons, FontAwesome5, MaterialIcons } from '@expo/vector-icons';

export const TestIcons: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Test des Icônes</Text>
      
      <View style={styles.iconRow}>
        <Text style={styles.label}>Ionicons:</Text>
        <Ionicons name="home" size={24} color="blue" />
        <Ionicons name="settings" size={24} color="green" />
        <Ionicons name="bulb" size={24} color="orange" />
        <Ionicons name="power" size={24} color="red" />
        <Ionicons name="sunny" size={24} color="yellow" />
        <Ionicons name="moon" size={24} color="purple" />
      </View>
      
      <View style={styles.iconRow}>
        <Text style={styles.label}>FontAwesome5:</Text>
        <FontAwesome5 name="home" size={24} color="blue" />
        <FontAwesome5 name="couch" size={24} color="green" />
        <FontAwesome5 name="bed" size={24} color="orange" />
        <FontAwesome5 name="utensils" size={24} color="red" />
        <FontAwesome5 name="bath" size={24} color="purple" />
        <FontAwesome5 name="briefcase" size={24} color="brown" />
      </View>
      
      <View style={styles.iconRow}>
        <Text style={styles.label}>MaterialIcons:</Text>
        <MaterialIcons name="home" size={24} color="blue" />
        <MaterialIcons name="settings" size={24} color="green" />
        <MaterialIcons name="lightbulb" size={24} color="orange" />
        <MaterialIcons name="power" size={24} color="red" />
        <MaterialIcons name="wb_sunny" size={24} color="yellow" />
        <MaterialIcons name="nightlight" size={24} color="purple" />
      </View>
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
  },
  iconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
    flexWrap: 'wrap',
  },
  label: {
    width: 100,
    fontSize: 14,
    fontWeight: '600',
    marginRight: 10,
  },
});
