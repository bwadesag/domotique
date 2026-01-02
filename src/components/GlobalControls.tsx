import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface GlobalControlsProps {
  onAllOn: () => void;
  onAllOff: () => void;
}

export const GlobalControls: React.FC<GlobalControlsProps> = ({
  onAllOn,
  onAllOff,
}) => {
  return (
    <View style={styles.globalControls}>
      <TouchableOpacity
        style={[styles.globalButton, styles.allOnButton]}
        onPress={onAllOn}
        activeOpacity={0.8}
      >
        <Ionicons name="sunny" size={20} color="#ffffff" />
        <Text style={styles.globalButtonText}>Tout Allumer</Text>
      </TouchableOpacity>
      
      <TouchableOpacity
        style={[styles.globalButton, styles.allOffButton]}
        onPress={onAllOff}
        activeOpacity={0.8}
      >
        <Ionicons name="moon" size={20} color="#ffffff" />
        <Text style={styles.globalButtonText}>Tout Éteindre</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  globalControls: {
    flexDirection: 'row',
    padding: 20,
    gap: 15,
  },
  globalButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    borderRadius: 16,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    gap: 10,
  },
  allOnButton: {
    backgroundColor: '#4CAF50',
  },
  allOffButton: {
    backgroundColor: '#f44336',
  },
  globalButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
