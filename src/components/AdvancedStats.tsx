import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AdvancedStatsProps {
  totalRooms: number;
  totalDevices: number;
  totalDevicesOn: number;
  levelStats: {
    RDC: { rooms: number; devices: number; devicesOn: number };
    ETAGE: { rooms: number; devices: number; devicesOn: number };
    SOUS_SOL: { rooms: number; devices: number; devicesOn: number };
  };
  deviceTypeStats: {
    light: number;
    climate: number;
    shutter: number;
    appliance: number;
  };
  onShowDetails: () => void;
}

export const AdvancedStats: React.FC<AdvancedStatsProps> = ({
  totalRooms,
  totalDevices,
  totalDevicesOn,
  levelStats,
  deviceTypeStats,
  onShowDetails,
}) => {
  const energyConsumption = totalDevicesOn * 0.5; // kWh
  const efficiencyPercentage = totalDevices > 0 ? Math.round((totalDevicesOn / totalDevices) * 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Statistiques avancées</Text>
        <TouchableOpacity onPress={onShowDetails} style={styles.detailsButton}>
          <Ionicons name="analytics" size={20} color="#007AFF" />
          <Text style={styles.detailsButtonText}>Détails</Text>
        </TouchableOpacity>
      </View>

      {/* Statistiques principales */}
      <View style={styles.mainStats}>
        <View style={styles.statCard}>
          <Ionicons name="home" size={24} color="#007AFF" />
          <Text style={styles.statNumber}>{totalRooms}</Text>
          <Text style={styles.statLabel}>Pièces</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="bulb" size={24} color="#FF9500" />
          <Text style={styles.statNumber}>{totalDevices}</Text>
          <Text style={styles.statLabel}>Appareils</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="flash" size={24} color="#34C759" />
          <Text style={styles.statNumber}>{totalDevicesOn}</Text>
          <Text style={styles.statLabel}>Actifs</Text>
        </View>
        <View style={styles.statCard}>
          <Ionicons name="trending-up" size={24} color="#FF3B30" />
          <Text style={styles.statNumber}>{energyConsumption.toFixed(1)}</Text>
          <Text style={styles.statLabel}>kWh</Text>
        </View>
      </View>

      {/* Statistiques par niveau */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Répartition par niveau</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {Object.entries(levelStats).map(([level, stats]) => (
            <View key={level} style={styles.levelCard}>
              <Text style={styles.levelName}>{level}</Text>
              <View style={styles.levelStats}>
                <View style={styles.levelStat}>
                  <Text style={styles.levelStatNumber}>{stats.rooms}</Text>
                  <Text style={styles.levelStatLabel}>Pièces</Text>
                </View>
                <View style={styles.levelStat}>
                  <Text style={styles.levelStatNumber}>{stats.devices}</Text>
                  <Text style={styles.levelStatLabel}>Appareils</Text>
                </View>
                <View style={styles.levelStat}>
                  <Text style={styles.levelStatNumber}>{stats.devicesOn}</Text>
                  <Text style={styles.levelStatLabel}>Actifs</Text>
                </View>
              </View>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Statistiques par type d'appareil */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Répartition par type</Text>
        <View style={styles.deviceTypeGrid}>
          {Object.entries(deviceTypeStats).map(([type, count]) => (
            <View key={type} style={styles.deviceTypeCard}>
              <Ionicons
                name={getDeviceTypeIcon(type)}
                size={20}
                color={getDeviceTypeColor(type)}
              />
              <Text style={styles.deviceTypeNumber}>{count}</Text>
              <Text style={styles.deviceTypeLabel}>{getDeviceTypeLabel(type)}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Indicateur d'efficacité */}
      <View style={styles.efficiencySection}>
        <Text style={styles.efficiencyTitle}>Efficacité énergétique</Text>
        <View style={styles.efficiencyBar}>
          <View
            style={[
              styles.efficiencyFill,
              { width: `${efficiencyPercentage}%` },
            ]}
          />
        </View>
        <Text style={styles.efficiencyText}>
          {efficiencyPercentage}% des appareils sont actifs
        </Text>
      </View>
    </View>
  );
};

const getDeviceTypeIcon = (type: string): string => {
  switch (type) {
    case 'light': return 'bulb';
    case 'climate': return 'thermometer';
    case 'shutter': return 'open';
    case 'appliance': return 'flash';
    default: return 'bulb';
  }
};

const getDeviceTypeColor = (type: string): string => {
  switch (type) {
    case 'light': return '#FF9500';
    case 'climate': return '#007AFF';
    case 'shutter': return '#34C759';
    case 'appliance': return '#FF3B30';
    default: return '#666';
  }
};

const getDeviceTypeLabel = (type: string): string => {
  switch (type) {
    case 'light': return 'Éclairage';
    case 'climate': return 'Climatisation';
    case 'shutter': return 'Volets';
    case 'appliance': return 'Appareils';
    default: return type;
  }
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  detailsButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
  },
  detailsButtonText: {
    fontSize: 14,
    color: '#007AFF',
    marginLeft: 4,
    fontWeight: '600',
  },
  mainStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  statCard: {
    alignItems: 'center',
    flex: 1,
    padding: 12,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#333',
    marginTop: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  levelCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    marginRight: 12,
    minWidth: 120,
  },
  levelName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
    textAlign: 'center',
  },
  levelStats: {
    alignItems: 'center',
  },
  levelStat: {
    alignItems: 'center',
    marginBottom: 4,
  },
  levelStatNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#007AFF',
  },
  levelStatLabel: {
    fontSize: 10,
    color: '#666',
  },
  deviceTypeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  deviceTypeCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    width: '48%',
    marginBottom: 8,
  },
  deviceTypeNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
    marginTop: 4,
  },
  deviceTypeLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
    textAlign: 'center',
  },
  efficiencySection: {
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#f8f9fa',
    borderRadius: 12,
  },
  efficiencyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 12,
  },
  efficiencyBar: {
    width: '100%',
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    marginBottom: 8,
  },
  efficiencyFill: {
    height: '100%',
    backgroundColor: '#34C759',
    borderRadius: 4,
  },
  efficiencyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
  },
});

