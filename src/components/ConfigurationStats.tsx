import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Building } from '../types/realDomotique';
import { calculateCompleteConfigurationStats, getLevelStats } from '../data/nyomCompleteConfigurationData';

interface ConfigurationStatsProps {
  building: Building;
}

const ConfigurationStats: React.FC<ConfigurationStatsProps> = ({ building }) => {
  const stats = calculateCompleteConfigurationStats(building);
  const levelStats = getLevelStats(building);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return '#4CAF50';
      case 'ERROR': return '#F44336';
      case 'UNKNOWN': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  const getStatSAColor = (color: string) => {
    switch (color) {
      case 'blue': return '#2196F3';
      case 'teal': return '#009688';
      case 'green': return '#4CAF50';
      case 'red': return '#F44336';
      case 'orange': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Statistiques de Configuration</Text>
      
      {/* Statistiques générales */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vue d'ensemble</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.totalRooms}</Text>
            <Text style={styles.statLabel}>Pièces</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.totalDevices}</Text>
            <Text style={styles.statLabel}>Appareils</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{stats.totalDevicesOn}</Text>
            <Text style={styles.statLabel}>Allumés</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {stats.totalDevices > 0 ? Math.round((stats.totalDevicesOn / stats.totalDevices) * 100) : 0}%
            </Text>
            <Text style={styles.statLabel}>Taux d'utilisation</Text>
          </View>
        </View>
      </View>

      {/* Statistiques par type d'appareil */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Par Type d'Appareil</Text>
        <View style={styles.typeStats}>
          {Object.entries(stats.devicesByType).map(([type, count]) => (
            <View key={type} style={styles.typeStatRow}>
              <Text style={styles.typeLabel}>{type.toUpperCase()}</Text>
              <View style={styles.typeBar}>
                <View 
                  style={[
                    styles.typeBarFill, 
                    { 
                      width: `${(count / stats.totalDevices) * 100}%`,
                      backgroundColor: getStatSAColor(type === 'light' ? 'green' : type === 'climate' ? 'teal' : type === 'shutter' ? 'blue' : 'orange')
                    }
                  ]} 
                />
              </View>
              <Text style={styles.typeCount}>{count}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Statistiques par statut */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Par Statut</Text>
        <View style={styles.statusStats}>
          {Object.entries(stats.devicesByStatus).map(([status, count]) => (
            <View key={status} style={styles.statusStatRow}>
              <View style={[styles.statusIndicator, { backgroundColor: getStatusColor(status) }]} />
              <Text style={styles.statusLabel}>{status}</Text>
              <Text style={styles.statusCount}>{count}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Statistiques par couleur STAT SA */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Par Couleur STAT SA</Text>
        <View style={styles.colorStats}>
          {Object.entries(stats.devicesByStatSA).map(([color, count]) => (
            <View key={color} style={styles.colorStatRow}>
              <View style={[styles.colorIndicator, { backgroundColor: getStatSAColor(color) }]} />
              <Text style={styles.colorLabel}>{color.toUpperCase()}</Text>
              <Text style={styles.colorCount}>{count}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Statistiques par niveau */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Par Niveau</Text>
        {Object.entries(levelStats).map(([level, levelData]) => (
          <View key={level} style={styles.levelCard}>
            <Text style={styles.levelName}>{level}</Text>
            <View style={styles.levelStats}>
              <Text style={styles.levelStat}>Pièces: {levelData.rooms}</Text>
              <Text style={styles.levelStat}>Appareils: {levelData.totalDevices}</Text>
              <Text style={styles.levelStat}>Surface: {levelData.totalArea}m²</Text>
              <Text style={styles.levelStat}>Moy/pièce: {levelData.averageDevicesPerRoom}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    width: '48%',
    marginBottom: 12,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2196F3',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  typeStats: {
    gap: 12,
  },
  typeStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  typeLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    minWidth: 80,
  },
  typeBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#e0e0e0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  typeBarFill: {
    height: '100%',
    borderRadius: 4,
  },
  typeCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    minWidth: 30,
    textAlign: 'right',
  },
  statusStats: {
    gap: 12,
  },
  statusStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  statusCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  colorStats: {
    gap: 12,
  },
  colorStatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  colorIndicator: {
    width: 16,
    height: 16,
    borderRadius: 8,
  },
  colorLabel: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 1,
  },
  colorCount: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  levelCard: {
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
  },
  levelName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  levelStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  levelStat: {
    fontSize: 12,
    color: '#666',
  },
});

export default ConfigurationStats;
