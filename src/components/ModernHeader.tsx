import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Platform,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface ModernHeaderProps {
  apartmentName: string;
  totalLightsOn: number;
  totalLights: number;
  totalEnergy: number;
  totalRooms: number;
  onSettingsPress: () => void;
  isModbusConnected?: boolean;
}

export const ModernHeader: React.FC<ModernHeaderProps> = ({
  apartmentName,
  totalLightsOn,
  totalLights,
  totalEnergy,
  totalRooms,
  onSettingsPress,
  isModbusConnected = false,
}) => {
  return (
    <View style={styles.header}>
      <View style={styles.headerTop}>
        <View style={styles.headerLeft}>
          <View style={styles.logoContainer}>
            <Ionicons name="home" size={28} color="#ffffff" />
          </View>
          <View style={styles.headerInfo}>
            <Text style={styles.headerTitle}>Smart Home</Text>
            <Text style={styles.headerSubtitle}>{apartmentName}</Text>
          </View>
        </View>
        {/* Bouton settings supprimé */}
      </View>
      
      {/* Statistiques en temps réel */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Ionicons name="bulb" size={20} color="#4CAF50" />
          <Text style={styles.statValue}>{totalLightsOn}</Text>
          <Text style={styles.statLabel}>Allumées</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Ionicons name="thermometer" size={20} color="#FF9800" />
          <Text style={styles.statValue}>22°C</Text>
          <Text style={styles.statLabel}>Température</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Ionicons name="grid" size={20} color="#2196F3" />
          <Text style={styles.statValue}>{totalRooms}</Text>
          <Text style={styles.statLabel}>Pièces</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={styles.statItem}>
          <Ionicons 
            name={isModbusConnected ? "wifi" : "wifi-outline"} 
            size={20} 
            color={isModbusConnected ? "#4CAF50" : "#FF5722"} 
          />
          <Text style={styles.statValue}>{isModbusConnected ? "ON" : "OFF"}</Text>
          <Text style={styles.statLabel}>Modbus</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    backgroundColor: '#1a1a2e',
    paddingTop: Platform.OS === 'android' ? 35 : 50, // Ajusté pour éviter la barre de notification
    paddingHorizontal: 20,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    marginTop: Platform.OS === 'android' ? 10 : 0, // Marge supplémentaire sur Android
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1, // Prend l'espace disponible
    marginRight: 10, // Espace entre le titre et le bouton settings
  },
  logoContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ffffff',
    marginBottom: 2,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#b0b0b0',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 20,
    padding: 20,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ffffff',
    marginTop: 5,
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    color: '#b0b0b0',
    textAlign: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    marginHorizontal: 10,
  },
});
