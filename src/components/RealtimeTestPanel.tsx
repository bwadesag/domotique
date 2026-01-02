import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator
} from 'react-native';
import { useRealtimeConnection } from '../hooks/useRealtimeConnection';
import { Building } from '../types/realDomotique';

interface RealtimeTestPanelProps {
  building: Building;
  setBuilding: (building: Building | ((prev: Building) => Building)) => void;
}

export const RealtimeTestPanel: React.FC<RealtimeTestPanelProps> = ({
  building,
  setBuilding
}) => {
  const {
    isConnected,
    isConnecting,
    activeMode,
    lastUpdate,
    totalUpdates,
    error,
    sendDeviceCommand,
    testConnection,
    reconnect,
    getStats,
    isWebSocketMode,
    isModbusMode,
    isOfflineMode
  } = useRealtimeConnection({ building, setBuilding });

  const [stats, setStats] = useState<any>(null);

  // Mettre à jour les statistiques
  useEffect(() => {
    const interval = setInterval(() => {
      setStats(getStats());
    }, 2000);

    return () => clearInterval(interval);
  }, [getStats]);

  const handleTestCommand = async () => {
    try {
      // Trouver le premier appareil pour le test
      const firstDevice = Object.values(building.levels)
        .flat()
        .find(room => room.devices.length > 0)?.devices[0];

      if (!firstDevice) {
        Alert.alert('Erreur', 'Aucun appareil trouvé pour le test');
        return;
      }

      const room = Object.values(building.levels)
        .flat()
        .find(r => r.devices.some(d => d.id === firstDevice.id));

      if (!room) {
        Alert.alert('Erreur', 'Pièce non trouvée');
        return;
      }

      const success = await sendDeviceCommand(
        firstDevice.id,
        room.id,
        'toggle',
        `RTU-${room.id}`,
        `COIL-${firstDevice.id}`
      );

      if (success) {
        Alert.alert('Succès', 'Commande de test envoyée');
      } else {
        Alert.alert('Erreur', 'Échec de l\'envoi de la commande');
      }
    } catch (error) {
      Alert.alert('Erreur', 'Erreur lors du test');
    }
  };

  const getModeColor = () => {
    switch (activeMode) {
      case 'websocket':
        return '#4CAF50'; // Vert
      case 'modbus':
        return '#FF9800'; // Orange
      case 'offline':
        return '#F44336'; // Rouge
      default:
        return '#9E9E9E'; // Gris
    }
  };

  const getModeIcon = () => {
    switch (activeMode) {
      case 'websocket':
        return '🌐';
      case 'modbus':
        return '📡';
      case 'offline':
        return '❌';
      default:
        return '❓';
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>🔌 Test Connexion Temps Réel</Text>
      </View>

      {/* Statut de connexion */}
      <View style={styles.statusCard}>
        <View style={styles.statusHeader}>
          <Text style={styles.statusTitle}>Statut de Connexion</Text>
          <View style={[styles.statusIndicator, { backgroundColor: getModeColor() }]}>
            <Text style={styles.statusText}>
              {getModeIcon()} {activeMode.toUpperCase()}
            </Text>
          </View>
        </View>

        <View style={styles.statusDetails}>
          <Text style={styles.statusItem}>
            <Text style={styles.label}>Connecté:</Text> {isConnected ? '✅ Oui' : '❌ Non'}
          </Text>
          <Text style={styles.statusItem}>
            <Text style={styles.label}>Mode:</Text> {activeMode}
          </Text>
          <Text style={styles.statusItem}>
            <Text style={styles.label}>Dernière mise à jour:</Text> {lastUpdate ? lastUpdate.toLocaleTimeString() : 'Jamais'}
          </Text>
          <Text style={styles.statusItem}>
            <Text style={styles.label}>Total mises à jour:</Text> {totalUpdates}
          </Text>
        </View>

        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>❌ {error}</Text>
          </View>
        )}
      </View>

      {/* Actions */}
      <View style={styles.actionsCard}>
        <Text style={styles.cardTitle}>Actions</Text>
        
        <TouchableOpacity
          style={[styles.button, isConnecting && styles.buttonDisabled]}
          onPress={testConnection}
          disabled={isConnecting}
        >
          {isConnecting ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>🧪 Tester la Connexion</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.secondaryButton]}
          onPress={reconnect}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>🔄 Reconnecter</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.testButton]}
          onPress={handleTestCommand}
          disabled={!isConnected}
        >
          <Text style={[styles.buttonText, !isConnected && styles.buttonTextDisabled]}>
            📤 Envoyer Commande Test
          </Text>
        </TouchableOpacity>
      </View>

      {/* Statistiques détaillées */}
      {stats && (
        <View style={styles.statsCard}>
          <Text style={styles.cardTitle}>Statistiques Détaillées</Text>
          
          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Modbus</Text>
            <Text style={styles.statItem}>
              Connecté: {stats.modbus.isConnected ? '✅' : '❌'}
            </Text>
            <Text style={styles.statItem}>
              File d'attente: {stats.modbus.queueLength}
            </Text>
            <Text style={styles.statItem}>
              Traitement: {stats.modbus.isProcessingQueue ? 'En cours' : 'Arrêté'}
            </Text>
          </View>

          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>WebSocket</Text>
            <Text style={styles.statItem}>
              Connecté: {stats.websocket.isConnected ? '✅' : '❌'}
            </Text>
            <Text style={styles.statItem}>
              Tentatives reconnexion: {stats.websocket.reconnectAttempts}
            </Text>
            <Text style={styles.statItem}>
              File d'attente: {stats.websocket.queueLength}
            </Text>
          </View>

          <View style={styles.statsSection}>
            <Text style={styles.sectionTitle}>Hybride</Text>
            <Text style={styles.statItem}>
              Mode actif: {stats.hybrid.activeMode}
            </Text>
            <Text style={styles.statItem}>
              Dernière mise à jour: {stats.hybrid.lastUpdate ? new Date(stats.hybrid.lastUpdate).toLocaleTimeString() : 'Jamais'}
            </Text>
            <Text style={styles.statItem}>
              Total mises à jour: {stats.hybrid.totalUpdates}
            </Text>
          </View>
        </View>
      )}

      {/* Informations de mode */}
      <View style={styles.infoCard}>
        <Text style={styles.cardTitle}>Modes de Connexion</Text>
        
        <View style={styles.modeInfo}>
          <Text style={[styles.modeItem, isWebSocketMode && styles.modeActive]}>
            🌐 WebSocket: Communication temps réel instantanée
          </Text>
          <Text style={[styles.modeItem, isModbusMode && styles.modeActive]}>
            📡 Modbus: Polling toutes les 2 secondes
          </Text>
          <Text style={[styles.modeItem, isOfflineMode && styles.modeActive]}>
            ❌ Hors ligne: Aucune connexion
          </Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#2196F3',
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  },
  statusCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  statusHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  statusTitle: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  statusIndicator: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
  },
  statusText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  statusDetails: {
    marginTop: 10,
  },
  statusItem: {
    marginBottom: 5,
    fontSize: 14,
  },
  label: {
    fontWeight: 'bold',
  },
  errorContainer: {
    marginTop: 10,
    padding: 10,
    backgroundColor: '#ffebee',
    borderRadius: 5,
  },
  errorText: {
    color: '#c62828',
    fontSize: 14,
  },
  actionsCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#2196F3',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
  },
  secondaryButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#2196F3',
  },
  testButton: {
    backgroundColor: '#4CAF50',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  secondaryButtonText: {
    color: '#2196F3',
  },
  buttonTextDisabled: {
    color: '#999',
  },
  statsCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  statsSection: {
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  statItem: {
    fontSize: 12,
    marginBottom: 3,
    color: '#666',
  },
  infoCard: {
    backgroundColor: '#fff',
    margin: 15,
    padding: 15,
    borderRadius: 10,
    elevation: 2,
  },
  modeInfo: {
    marginTop: 10,
  },
  modeItem: {
    fontSize: 14,
    marginBottom: 8,
    padding: 8,
    backgroundColor: '#f5f5f5',
    borderRadius: 5,
  },
  modeActive: {
    backgroundColor: '#e3f2fd',
    borderLeftWidth: 4,
    borderLeftColor: '#2196F3',
  },
});

