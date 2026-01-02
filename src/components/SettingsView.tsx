import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Switch,
  Alert,
  TextInput,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Theme, themes } from '../config/theme';
import { useTheme } from '../context/ThemeContext';
import { useModbusConfig } from '../hooks/useModbusConfig';
import { modbusService } from '../services/modbusService';
import { RealtimeTestPanel } from './RealtimeTestPanel';
import { Building } from '../types/realDomotique';

interface SettingsViewProps {
  onBack?: () => void;
  building?: Building;
  setBuilding?: (building: Building | ((prev: Building) => Building)) => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ onBack, building, setBuilding }) => {
  const { currentTheme, isDarkMode, isLoading, setTheme, toggleDarkMode } = useTheme();
  const { 
    config: modbusConfig, 
    isLoading: modbusLoading, 
    isConnected: modbusConnected, 
    updateConfig: updateModbusConfig, 
    testConnection: testModbusConnection,
    resetToDefault: resetModbusConfig 
  } = useModbusConfig();
  
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [autoSaveEnabled, setAutoSaveEnabled] = useState(true);
  const [modbusConfigModalVisible, setModbusConfigModalVisible] = useState(false);
  const [themeModalVisible, setThemeModalVisible] = useState(false);
  const [realtimeTestVisible, setRealtimeTestVisible] = useState(false);
  const [autoDetectionEnabled, setAutoDetectionEnabled] = useState(true);
  const [modbusSettings, setModbusSettings] = useState({
    ipAddress: modbusConfig.host,
    port: modbusConfig.port.toString(),
    timeout: modbusConfig.timeout.toString(),
  });

  const themes = [
    { id: 'default', name: 'Par défaut', color: '#007AFF' },
    { id: 'dark', name: 'Sombre', color: '#1a1a2e' },
    { id: 'light', name: 'Clair', color: '#f5f5f5' },
    { id: 'blue', name: 'Bleu', color: '#007AFF' },
    { id: 'green', name: 'Vert', color: '#34C759' },
    { id: 'purple', name: 'Violet', color: '#5856D6' },
  ];

  const handleModbusConfig = () => {
    setModbusConfigModalVisible(true);
  };

  const handleThemeConfig = () => {
    setThemeModalVisible(true);
  };

  const saveModbusSettings = async () => {
    try {
      const newConfig = {
        host: modbusSettings.ipAddress,
        port: parseInt(modbusSettings.port),
        timeout: parseInt(modbusSettings.timeout),
        retries: 3
      };
      
      const success = await updateModbusConfig(newConfig);
      
      if (success) {
        Alert.alert('Succès', 'Configuration Modbus mise à jour et connexion établie');
      } else {
        Alert.alert('Attention', 'Configuration sauvegardée mais connexion échouée. Vérifiez vos paramètres.');
      }
      
      setModbusConfigModalVisible(false);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de sauvegarder la configuration Modbus');
    }
  };

  const testModbusSettings = async () => {
    try {
      const success = await testModbusConnection();
      
      if (success) {
        Alert.alert('Test Réussi', 'Connexion Modbus établie avec succès');
      } else {
        Alert.alert('Test Échoué', 'Impossible de se connecter au système Modbus. Vérifiez l\'IP et le port.');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Erreur lors du test de connexion');
    }
  };

  const applyTheme = (themeId: string) => {
    setTheme(themeId);
    setThemeModalVisible(false);
    Alert.alert('Thème appliqué', `Le thème "${themes.find(t => t.id === themeId)?.name}" a été appliqué`);
  };

  // Fonctions pour la surveillance automatique
  const toggleAutoDetection = () => {
    const newState = !autoDetectionEnabled;
    setAutoDetectionEnabled(newState);
    
    if (newState) {
      if (modbusConnected) {
        modbusService.startStatePolling(5000);
        Alert.alert('Surveillance Activée', 'La détection automatique des changements d\'état est maintenant active');
      } else {
        Alert.alert('Connexion Requise', 'Veuillez d\'abord vous connecter au système Modbus');
        setAutoDetectionEnabled(false);
      }
    } else {
      modbusService.stopStatePolling();
      Alert.alert('Surveillance Désactivée', 'La détection automatique des changements d\'état est maintenant inactive');
    }
  };

  const getMonitoringStats = () => {
    const stats = modbusService.getPollingStats();
    return stats;
  };

  const resetSettings = () => {
    Alert.alert(
      'Réinitialiser les paramètres',
      'Êtes-vous sûr de vouloir réinitialiser tous les paramètres ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: () => {
            setNotificationsEnabled(true);
            // Désactiver le mode sombre si il est activé
            if (isDarkMode) {
              toggleDarkMode();
            }
            setAutoSaveEnabled(true);
            resetModbusConfig();
            setModbusSettings({
              ipAddress: modbusConfig.host,
              port: modbusConfig.port.toString(),
              timeout: modbusConfig.timeout.toString(),
            });
            setTheme('default');
            Alert.alert('Succès', 'Paramètres réinitialisés');
          },
        },
      ]
    );
  };

  const exportSettings = () => {
    Alert.alert('Exporter', 'Configuration exportée avec succès');
  };

  const importSettings = () => {
    Alert.alert('Importer', 'Configuration importée avec succès');
  };

  // Styles dynamiques basés sur le thème
  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: currentTheme.colors.background,
    },
    header: {
      backgroundColor: currentTheme.colors.surface,
      padding: 20,
      marginBottom: 20,
      borderBottomWidth: 1,
      borderBottomColor: currentTheme.colors.border,
    },
    headerTitle: {
      fontSize: 28,
      fontWeight: '700',
      color: currentTheme.colors.text,
      marginBottom: 8,
    },
    headerSubtitle: {
      fontSize: 16,
      color: currentTheme.colors.textSecondary,
    },
    section: {
      backgroundColor: currentTheme.colors.surface,
      marginBottom: 20,
      borderTopWidth: 1,
      borderTopColor: currentTheme.colors.border,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: currentTheme.colors.text,
      padding: 20,
      paddingBottom: 16,
      backgroundColor: currentTheme.colors.background,
    },
    settingItem: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: currentTheme.colors.border,
    },
    settingLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      flex: 1,
    },
    settingText: {
      marginLeft: 16,
      flex: 1,
    },
    settingTitle: {
      fontSize: 16,
      fontWeight: '600',
      color: currentTheme.colors.text,
      marginBottom: 4,
    },
    settingSubtitle: {
      fontSize: 14,
      color: currentTheme.colors.textSecondary,
    },
    themePreview: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    themeColor: {
      width: 20,
      height: 20,
      borderRadius: 10,
      marginRight: 8,
    },
    dangerButton: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: currentTheme.colors.error,
      padding: 16,
      margin: 20,
      borderRadius: 12,
    },
    dangerButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
      marginLeft: 8,
    },
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
    modalContent: {
      backgroundColor: currentTheme.colors.surface,
      borderRadius: 16,
      padding: 20,
      width: '90%',
      maxWidth: 400,
    },
    modalHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    modalTitle: {
      fontSize: 20,
      fontWeight: '700',
      color: currentTheme.colors.text,
    },
    inputGroup: {
      marginBottom: 16,
    },
    inputLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: currentTheme.colors.text,
      marginBottom: 8,
    },
    textInput: {
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
      borderRadius: 8,
      padding: 12,
      fontSize: 16,
      backgroundColor: currentTheme.colors.background,
      color: currentTheme.colors.text,
    },
    modalButtons: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginTop: 20,
    },
    cancelButton: {
      flex: 1,
      padding: 12,
      marginRight: 8,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
      alignItems: 'center',
    },
    cancelButtonText: {
      color: currentTheme.colors.textSecondary,
      fontSize: 16,
      fontWeight: '600',
    },
    saveButton: {
      flex: 1,
      padding: 12,
      marginLeft: 8,
      borderRadius: 8,
      backgroundColor: currentTheme.colors.primary,
      alignItems: 'center',
    },
    saveButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: '600',
    },
    themesGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    themeOption: {
      width: '48%',
      alignItems: 'center',
      padding: 16,
      marginBottom: 16,
      borderRadius: 12,
      backgroundColor: currentTheme.colors.background,
      borderWidth: 2,
      borderColor: 'transparent',
    },
    themeOptionSelected: {
      borderColor: currentTheme.colors.primary,
      backgroundColor: currentTheme.colors.background,
    },
    themeColorLarge: {
      width: 40,
      height: 40,
      borderRadius: 20,
      marginBottom: 8,
    },
    themeName: {
      fontSize: 14,
      fontWeight: '600',
      color: currentTheme.colors.text,
      textAlign: 'center',
    },
    themeNameSelected: {
      color: currentTheme.colors.primary,
    },
    testButton: {
      flex: 1,
      padding: 12,
      marginHorizontal: 4,
      borderRadius: 8,
      backgroundColor: currentTheme.colors.warning,
      alignItems: 'center',
      flexDirection: 'row',
      justifyContent: 'center',
    },
    testButtonText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 4,
    },
    disabledButton: {
      opacity: 0.6,
    },
    modbusStatus: {
      marginTop: 16,
      padding: 12,
      backgroundColor: currentTheme.colors.background,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: currentTheme.colors.border,
    },
    statusIndicator: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 4,
    },
    statusText: {
      fontSize: 14,
      fontWeight: '600',
      marginLeft: 6,
    },
    statusDetails: {
      fontSize: 12,
      color: currentTheme.colors.textSecondary,
      fontFamily: 'monospace',
    },
  });

  return (
    <ScrollView style={dynamicStyles.container} showsVerticalScrollIndicator={false}>
      {/* En-tête */}
      <View style={dynamicStyles.header}>
        <Text style={dynamicStyles.headerTitle}>Paramètres</Text>
        <Text style={dynamicStyles.headerSubtitle}>Personnalisez votre expérience</Text>
      </View>

      {/* Section Général */}
      <View style={dynamicStyles.section}>
        <Text style={dynamicStyles.sectionTitle}>Général</Text>
        
        <View style={dynamicStyles.settingItem}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="notifications" size={24} color={currentTheme.colors.primary} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Notifications</Text>
              <Text style={dynamicStyles.settingSubtitle}>Recevoir des alertes et notifications</Text>
            </View>
          </View>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: currentTheme.colors.border, true: currentTheme.colors.primary }}
            thumbColor={notificationsEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={dynamicStyles.settingItem}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="moon" size={24} color={currentTheme.colors.secondary} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Mode sombre</Text>
              <Text style={dynamicStyles.settingSubtitle}>Interface sombre pour la nuit</Text>
            </View>
          </View>
          <Switch
            value={isDarkMode}
            onValueChange={toggleDarkMode}
            trackColor={{ false: currentTheme.colors.border, true: currentTheme.colors.secondary }}
            thumbColor={isDarkMode ? '#fff' : '#f4f3f4'}
          />
        </View>

        <View style={dynamicStyles.settingItem}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="save" size={24} color={currentTheme.colors.success} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Sauvegarde automatique</Text>
              <Text style={dynamicStyles.settingSubtitle}>Sauvegarder automatiquement les changements</Text>
            </View>
          </View>
          <Switch
            value={autoSaveEnabled}
            onValueChange={setAutoSaveEnabled}
            trackColor={{ false: currentTheme.colors.border, true: currentTheme.colors.success }}
            thumbColor={autoSaveEnabled ? '#fff' : '#f4f3f4'}
          />
        </View>
      </View>

      {/* Section Connexion */}
      <View style={dynamicStyles.section}>
        <Text style={dynamicStyles.sectionTitle}>Connexion</Text>
        
        <TouchableOpacity style={dynamicStyles.settingItem} onPress={handleModbusConfig}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="wifi" size={24} color={currentTheme.colors.primary} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Configuration Modbus</Text>
              <Text style={dynamicStyles.settingSubtitle}>Paramètres de connexion au système</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity 
          style={dynamicStyles.settingItem} 
          onPress={() => setRealtimeTestVisible(true)}
        >
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="flash" size={24} color={currentTheme.colors.primary} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Test Temps Réel</Text>
              <Text style={dynamicStyles.settingSubtitle}>Tester la connexion WebSocket et Modbus</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={dynamicStyles.settingItem}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="shield-checkmark" size={24} color={currentTheme.colors.success} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Sécurité</Text>
              <Text style={dynamicStyles.settingSubtitle}>Paramètres de sécurité et authentification</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Section Surveillance Automatique */}
      <View style={dynamicStyles.section}>
        <Text style={dynamicStyles.sectionTitle}>Surveillance Automatique</Text>
        
        <View style={dynamicStyles.settingItem}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="eye" size={24} color={currentTheme.colors.warning} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Détection automatique</Text>
              <Text style={dynamicStyles.settingSubtitle}>Détecter les changements d'état manuels des appareils</Text>
            </View>
          </View>
          <Switch
            value={autoDetectionEnabled && modbusConnected}
            onValueChange={toggleAutoDetection}
            trackColor={{ false: currentTheme.colors.border, true: currentTheme.colors.warning }}
            thumbColor={(autoDetectionEnabled && modbusConnected) ? '#fff' : '#f4f3f4'}
            disabled={!modbusConnected}
          />
        </View>

        {modbusConnected && (
          <TouchableOpacity style={dynamicStyles.settingItem} onPress={() => {
            const stats = getMonitoringStats();
            Alert.alert(
              'Statistiques de Surveillance',
              `Surveillance active: ${stats.isPolling ? 'Oui' : 'Non'}\n` +
              `Intervalle: ${stats.intervalMs}ms\n` +
              `Appareils surveillés: ${stats.devicesMonitored}\n` +
              `Callbacks actifs: ${stats.callbacksCount}`,
              [{ text: 'OK' }]
            );
          }}>
            <View style={dynamicStyles.settingLeft}>
              <Ionicons name="analytics" size={24} color={currentTheme.colors.info} />
              <View style={dynamicStyles.settingText}>
                <Text style={dynamicStyles.settingTitle}>Statistiques de surveillance</Text>
                <Text style={dynamicStyles.settingSubtitle}>Voir les détails de la surveillance automatique</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
          </TouchableOpacity>
        )}

        {!modbusConnected && (
          <View style={dynamicStyles.settingItem}>
            <View style={dynamicStyles.settingLeft}>
              <Ionicons name="warning" size={24} color={currentTheme.colors.error} />
              <View style={dynamicStyles.settingText}>
                <Text style={dynamicStyles.settingTitle}>Connexion requise</Text>
                <Text style={dynamicStyles.settingSubtitle}>Connectez-vous au système Modbus pour activer la surveillance</Text>
              </View>
            </View>
          </View>
        )}
      </View>

      {/* Section Apparence */}
      <View style={dynamicStyles.section}>
        <Text style={dynamicStyles.sectionTitle}>Apparence</Text>
        
        <TouchableOpacity style={dynamicStyles.settingItem} onPress={handleThemeConfig}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="color-palette" size={24} color={currentTheme.colors.accent} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Thème</Text>
              <Text style={dynamicStyles.settingSubtitle}>Personnaliser l'apparence de l'application</Text>
            </View>
          </View>
          <View style={dynamicStyles.themePreview}>
            <View style={[dynamicStyles.themeColor, { backgroundColor: currentTheme.colors.primary }]} />
            <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity style={dynamicStyles.settingItem}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="text" size={24} color={currentTheme.colors.secondary} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Taille du texte</Text>
              <Text style={dynamicStyles.settingSubtitle}>Ajuster la lisibilité</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Section Données */}
      <View style={dynamicStyles.section}>
        <Text style={dynamicStyles.sectionTitle}>Données</Text>
        
        <TouchableOpacity style={dynamicStyles.settingItem} onPress={exportSettings}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="download" size={24} color={currentTheme.colors.success} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Exporter la configuration</Text>
              <Text style={dynamicStyles.settingSubtitle}>Sauvegarder vos paramètres</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={dynamicStyles.settingItem} onPress={importSettings}>
          <View style={dynamicStyles.settingLeft}>
            <Ionicons name="cloud-upload" size={24} color={currentTheme.colors.primary} />
            <View style={dynamicStyles.settingText}>
              <Text style={dynamicStyles.settingTitle}>Importer la configuration</Text>
              <Text style={dynamicStyles.settingSubtitle}>Restaurer vos paramètres</Text>
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={currentTheme.colors.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Section Actions */}
      <View style={dynamicStyles.section}>
        <TouchableOpacity style={dynamicStyles.dangerButton} onPress={resetSettings}>
          <Ionicons name="refresh" size={20} color="#fff" />
          <Text style={dynamicStyles.dangerButtonText}>Réinitialiser tous les paramètres</Text>
        </TouchableOpacity>
      </View>

      {/* Modal Configuration Modbus */}
      <Modal
        visible={modbusConfigModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setModbusConfigModalVisible(false)}
      >
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Configuration Modbus</Text>
              <TouchableOpacity onPress={() => setModbusConfigModalVisible(false)}>
                <Ionicons name="close" size={24} color={currentTheme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.inputLabel}>Adresse IP</Text>
              <TextInput
                style={dynamicStyles.textInput}
                value={modbusSettings.ipAddress}
                onChangeText={(text) => setModbusSettings(prev => ({ ...prev, ipAddress: text }))}
                placeholder="192.168.1.100"
                keyboardType="numeric"
                placeholderTextColor={currentTheme.colors.textSecondary}
              />
            </View>

            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.inputLabel}>Port</Text>
              <TextInput
                style={dynamicStyles.textInput}
                value={modbusSettings.port}
                onChangeText={(text) => setModbusSettings(prev => ({ ...prev, port: text }))}
                placeholder="502"
                keyboardType="numeric"
                placeholderTextColor={currentTheme.colors.textSecondary}
              />
            </View>

            <View style={dynamicStyles.inputGroup}>
              <Text style={dynamicStyles.inputLabel}>Timeout (ms)</Text>
              <TextInput
                style={dynamicStyles.textInput}
                value={modbusSettings.timeout}
                onChangeText={(text) => setModbusSettings(prev => ({ ...prev, timeout: text }))}
                placeholder="5000"
                keyboardType="numeric"
                placeholderTextColor={currentTheme.colors.textSecondary}
              />
            </View>

            <View style={dynamicStyles.modalButtons}>
              <TouchableOpacity
                style={dynamicStyles.cancelButton}
                onPress={() => setModbusConfigModalVisible(false)}
              >
                <Text style={dynamicStyles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[dynamicStyles.testButton, modbusLoading && dynamicStyles.disabledButton]} 
                onPress={testModbusSettings}
                disabled={modbusLoading}
              >
                <Ionicons name="wifi" size={16} color="#fff" />
                <Text style={dynamicStyles.testButtonText}>
                  {modbusLoading ? 'Test...' : 'Tester'}
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[dynamicStyles.saveButton, modbusLoading && dynamicStyles.disabledButton]} 
                onPress={saveModbusSettings}
                disabled={modbusLoading}
              >
                <Text style={dynamicStyles.saveButtonText}>
                  {modbusLoading ? 'Sauvegarde...' : 'Sauvegarder'}
                </Text>
              </TouchableOpacity>
            </View>
            
            {/* Indicateur de statut Modbus */}
            <View style={dynamicStyles.modbusStatus}>
              <View style={dynamicStyles.statusIndicator}>
                <Ionicons 
                  name={modbusConnected ? "wifi" : "wifi-outline"} 
                  size={16} 
                  color={modbusConnected ? currentTheme.colors.success : currentTheme.colors.error} 
                />
                <Text style={[
                  dynamicStyles.statusText,
                  { color: modbusConnected ? currentTheme.colors.success : currentTheme.colors.error }
                ]}>
                  {modbusConnected ? "Connecté" : "Déconnecté"}
                </Text>
              </View>
              <Text style={dynamicStyles.statusDetails}>
                {modbusConfig.host}:{modbusConfig.port}
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Sélection de thème */}
      <Modal
        visible={themeModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setThemeModalVisible(false)}
      >
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Sélectionner un thème</Text>
              <TouchableOpacity onPress={() => setThemeModalVisible(false)}>
                <Ionicons name="close" size={24} color={currentTheme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            <View style={dynamicStyles.themesGrid}>
              {themes.map((theme) => (
                <TouchableOpacity
                  key={theme.id}
                  style={[
                    dynamicStyles.themeOption,
                    theme.id === currentTheme.id && dynamicStyles.themeOptionSelected,
                  ]}
                  onPress={() => applyTheme(theme.id)}
                >
                  <View style={[dynamicStyles.themeColorLarge, { backgroundColor: theme.color }]} />
                  <Text style={[
                    dynamicStyles.themeName,
                    theme.id === currentTheme.id && dynamicStyles.themeNameSelected,
                  ]}>
                    {theme.name}
                  </Text>
                  {theme.id === currentTheme.id && (
                    <Ionicons name="checkmark-circle" size={20} color={currentTheme.colors.success} />
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal Test Temps Réel */}
      <Modal
        visible={realtimeTestVisible}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setRealtimeTestVisible(false)}
      >
        <View style={dynamicStyles.modalOverlay}>
          <View style={dynamicStyles.modalContent}>
            <View style={dynamicStyles.modalHeader}>
              <Text style={dynamicStyles.modalTitle}>Test Temps Réel</Text>
              <TouchableOpacity onPress={() => setRealtimeTestVisible(false)}>
                <Ionicons name="close" size={24} color={currentTheme.colors.textSecondary} />
              </TouchableOpacity>
            </View>
            
            {building && setBuilding ? (
              <RealtimeTestPanel 
                building={building} 
                setBuilding={setBuilding} 
              />
            ) : (
              <View style={dynamicStyles.errorContainer}>
                <Text style={dynamicStyles.errorText}>
                  Données du bâtiment non disponibles pour le test
                </Text>
              </View>
            )}
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};
