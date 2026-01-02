import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Room, LightDevice } from '../types/realDomotique';
import { useTheme } from '../context/ThemeContext';

interface HomeViewProps {
  totalRooms: number;
  totalDevices: number;
  totalDevicesOn: number;
  selectedLevel: 'RDC' | 'ETAGE' | 'SOUS_SOL';
  onLevelChange: (level: 'RDC' | 'ETAGE' | 'SOUS_SOL') => void;
  onQuickAction: (action: string) => void;
  onShowRooms: () => void;
  onShowScenarios: () => void;
  onShowStats: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  totalRooms,
  totalDevices,
  totalDevicesOn,
  selectedLevel,
  onLevelChange,
  onQuickAction,
  onShowRooms,
  onShowScenarios,
  onShowStats,
}) => {
  const { currentTheme, isLoading } = useTheme();
  const energyConsumption = totalDevicesOn * 0.5; // kWh (simulated)
  const efficiencyPercentage = totalDevices > 0 ? Math.round((totalDevicesOn / totalDevices) * 100) : 0;



  const quickActions = [
    {
      id: 'all-on',
      title: 'Tout allumer',
      subtitle: 'Niveau actuel',
      icon: 'bulb',
      color: '#FF9500',
      action: 'all-on',
    },
    {
      id: 'all-off',
      title: 'Tout éteindre',
      subtitle: 'Niveau actuel',
      icon: 'moon',
      color: '#5856D6',
      action: 'all-off',
    },
    {
      id: 'away-mode',
      title: 'Mode absence',
      subtitle: 'Économie d\'énergie',
      icon: 'lock-closed',
      color: '#FF3B30',
      action: 'away-mode',
    },
    {
      id: 'night-mode',
      title: 'Mode nuit',
      subtitle: 'Sommeil',
      icon: 'bed',
      color: '#34C759',
      action: 'night-mode',
    },
  ];

  const levels = [
    { key: 'RDC', label: 'RDC', icon: 'home', color: '#007AFF' },
    { key: 'ETAGE', label: 'Étage', icon: 'business', color: '#FF9500' },
    { key: 'SOUS_SOL', label: 'Sous-sol', icon: 'layers', color: '#5856D6' },
  ];



  // Utiliser des styles fixes pour l'instant
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f5f5f5',
    },
    contentContainer: {
      padding: 16,
      paddingBottom: 32,
    },
    welcomeHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 16,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    welcomeText: {
      flex: 1,
    },
    welcomeTitle: {
      fontSize: 24,
      fontWeight: '700',
      color: '#333',
      marginBottom: 4,
    },
    welcomeSubtitle: {
      fontSize: 14,
      color: '#666',
    },
    statusIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 8,
    },
    statusText: {
      fontSize: 12,
      color: '#4CAF50',
      fontWeight: '600',
    },
    levelSelector: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 16,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '700',
      color: '#333',
      marginBottom: 16,
    },
    levelButtons: {
      flexDirection: 'row',
      gap: 12,
    },
    levelButton: {
      flex: 1,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      paddingVertical: 12,
      paddingHorizontal: 16,
      borderRadius: 12,
      backgroundColor: '#f8f9fa',
      borderWidth: 2,
      borderColor: 'transparent',
    },
    levelButtonActive: {
      backgroundColor: '#007AFF',
    },
    levelButtonText: {
      fontSize: 14,
      fontWeight: '600',
      color: '#666',
      marginLeft: 8,
    },
    levelButtonTextActive: {
      color: '#fff',
    },
    metricsSection: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 16,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    metricsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    metricCard: {
      flex: 1,
      minWidth: '45%',
      alignItems: 'center',
      padding: 16,
      backgroundColor: '#f8f9fa',
      borderRadius: 12,
    },
    metricNumber: {
      fontSize: 24,
      fontWeight: '700',
      color: '#333',
      marginTop: 8,
      marginBottom: 4,
    },
    metricLabel: {
      fontSize: 12,
      color: '#666',
      fontWeight: '500',
    },
    quickActionsSection: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 16,
      marginBottom: 20,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    quickActionsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 12,
    },
    quickActionCard: {
      flex: 1,
      minWidth: '45%',
      alignItems: 'center',
      padding: 16,
      backgroundColor: '#f8f9fa',
      borderRadius: 12,
    },
    actionIcon: {
      width: 48,
      height: 48,
      borderRadius: 24,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    actionTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: '#333',
      marginBottom: 4,
      textAlign: 'center',
    },
    actionSubtitle: {
      fontSize: 12,
      color: '#666',
      textAlign: 'center',
    },
    efficiencySection: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 16,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    efficiencyBar: {
      height: 8,
      backgroundColor: '#f0f0f0',
      borderRadius: 4,
      marginBottom: 12,
      overflow: 'hidden',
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
  
  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.contentContainer}
    >
      {/* En-tête de bienvenue */}
      <View style={styles.welcomeHeader}>
        <View style={styles.welcomeText}>
          <Text style={styles.welcomeTitle}>Bienvenue !</Text>
          <Text style={styles.welcomeSubtitle}>
            Votre bâtiment intelligent est sous contrôle
          </Text>
        </View>
        <View style={styles.statusIndicator}>
          <View style={[styles.statusDot, { backgroundColor: '#4CAF50' }]} />
          <Text style={styles.statusText}>Connecté</Text>
        </View>
      </View>

      {/* Sélecteur de niveau rapide */}
      <View style={styles.levelSelector}>
        <Text style={styles.sectionTitle}>Niveau actuel</Text>
        <View style={styles.levelButtons}>
          {levels.map((level) => (
            <TouchableOpacity
              key={level.key}
              style={[
                styles.levelButton,
                selectedLevel === level.key && styles.levelButtonActive,
                { borderColor: level.color },
              ]}
              onPress={() => onLevelChange(level.key as 'RDC' | 'ETAGE' | 'SOUS_SOL')}
            >
              <Ionicons
                name={level.icon as any}
                size={20}
                color={selectedLevel === level.key ? '#fff' : level.color}
              />
              <Text
                style={[
                  styles.levelButtonText,
                  selectedLevel === level.key && styles.levelButtonTextActive,
                ]}
              >
                {level.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Métriques principales */}
      <View style={styles.metricsSection}>
        <Text style={styles.sectionTitle}>Vue d'ensemble</Text>
        <View style={styles.metricsGrid}>
          <View style={styles.metricCard}>
            <Ionicons name="home" size={24} color="#007AFF" />
            <Text style={styles.metricNumber}>{totalRooms}</Text>
            <Text style={styles.metricLabel}>Pièces</Text>
          </View>
          <View style={styles.metricCard}>
            <Ionicons name="bulb" size={24} color="#FF9500" />
            <Text style={styles.metricNumber}>{totalDevices}</Text>
            <Text style={styles.metricLabel}>Appareils</Text>
          </View>
          <View style={styles.metricCard}>
            <Ionicons name="flash" size={24} color="#34C759" />
            <Text style={styles.metricNumber}>{totalDevicesOn}</Text>
            <Text style={styles.metricLabel}>Actifs</Text>
          </View>
          <View style={styles.metricCard}>
            <Ionicons name="trending-up" size={24} color="#FF3B30" />
            <Text style={styles.metricNumber}>{energyConsumption.toFixed(1)}</Text>
            <Text style={styles.metricLabel}>kWh</Text>
          </View>
        </View>
      </View>

      {/* Actions rapides */}
      <View style={styles.quickActionsSection}>
        <Text style={styles.sectionTitle}>Actions rapides</Text>
        <View style={styles.quickActionsGrid}>
          {quickActions.map((action) => (
            <TouchableOpacity
              key={action.id}
              style={styles.quickActionCard}
              onPress={() => onQuickAction(action.action)}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color }]}>
                <Ionicons name={action.icon as any} size={24} color="#fff" />
              </View>
              <Text style={styles.actionTitle}>{action.title}</Text>
              <Text style={styles.actionSubtitle}>{action.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>



      {/* Indicateur d'efficacité */}
      <View style={styles.efficiencySection}>
        <Text style={styles.sectionTitle}>Efficacité énergétique</Text>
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
    </ScrollView>
  );
};


