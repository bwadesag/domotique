import { useState, useEffect, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { realtimeService, RealtimeConfig, RealtimeStats } from '../services/realtimeService';
import { DeviceStateChange } from '../services/modbusService';

interface UseRealtimeConnectionProps {
  building: any; // Type Building de votre application
  setBuilding: (building: any) => void;
}

export const useRealtimeConnection = ({
  building,
  setBuilding
}: UseRealtimeConnectionProps) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [activeMode, setActiveMode] = useState<'websocket' | 'modbus' | 'offline'>('offline');
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);
  const [totalUpdates, setTotalUpdates] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const isInitialized = useRef(false);

  // Callback pour gérer les changements d'état
  const handleStateChange = useCallback((change: DeviceStateChange) => {
    console.log(`🔄 Changement d'état reçu: ${change.deviceId} dans ${change.roomId}`);
    
    // Mettre à jour l'état de l'application
    setBuilding((prevBuilding: any) => {
      const newBuilding = { ...prevBuilding };
      
      // Parcourir tous les niveaux pour trouver l'appareil
      Object.keys(newBuilding.levels).forEach(level => {
        const rooms = newBuilding.levels[level as keyof typeof newBuilding.levels];
        const roomIndex = rooms.findIndex((room: any) => room.id === change.roomId);
        
        if (roomIndex !== -1) {
          const deviceIndex = rooms[roomIndex].devices.findIndex((device: any) => device.id === change.deviceId);
          
          if (deviceIndex !== -1) {
            const oldState = rooms[roomIndex].devices[deviceIndex].isOn;
            const newState = change.newState;
            
            // Mettre à jour l'état de l'appareil
            rooms[roomIndex].devices[deviceIndex].isOn = newState;
            
            console.log(`✅ État mis à jour: ${change.deviceId} ${oldState ? 'ON' : 'OFF'} → ${newState ? 'ON' : 'OFF'}`);
            
            // Afficher une notification si le changement est manuel
            if (change.source === 'manual') {
              const deviceName = rooms[roomIndex].devices[deviceIndex].name;
              const roomName = rooms[roomIndex].name;
              
              Alert.alert(
                'Changement Détecté',
                `${deviceName} dans ${roomName} a été ${newState ? 'allumé' : 'éteint'} manuellement`,
                [{ text: 'OK' }],
                { cancelable: true }
              );
            }
          }
        }
      });
      
      return newBuilding;
    });

    setLastUpdate(new Date());
    setTotalUpdates(prev => prev + 1);
  }, [setBuilding]);

  // Callback pour gérer les changements de connexion
  const handleConnectionChange = useCallback((connected: boolean) => {
    console.log(`🔌 Connexion temps réel: ${connected ? 'établie' : 'perdue'}`);
    setIsConnected(connected);
    setIsConnecting(false);
    
    if (!connected) {
      setError('Connexion perdue');
    } else {
      setError(null);
    }
  }, []);

  // Callback pour gérer les erreurs
  const handleError = useCallback((errorMessage: string) => {
    console.error('❌ Erreur temps réel:', errorMessage);
    setError(errorMessage);
    setIsConnecting(false);
  }, []);

  // Initialiser la connexion
  const initializeConnection = useCallback(async () => {
    if (isInitialized.current) {
      return;
    }

    try {
      setIsConnecting(true);
      setError(null);

      console.log('🚀 Initialisation de la connexion temps réel...');

      // Configurer les callbacks
      realtimeService.onStateChange(handleStateChange);
      realtimeService.onConnectionChange(handleConnectionChange);
      realtimeService.onError(handleError);

      // Initialiser le service
      const connected = await realtimeService.initialize();
      
      if (connected) {
        // Configurer les appareils à surveiller
        const devicesToMonitor = extractDevicesFromBuilding(building);
        realtimeService.setDevicesToMonitor(devicesToMonitor);

        // Démarrer la surveillance
        await realtimeService.startMonitoring();
        
        setIsConnected(true);
        setActiveMode(realtimeService.getActiveMode());
        console.log('✅ Connexion temps réel initialisée');
      } else {
        setError('Impossible d\'établir une connexion');
      }

      isInitialized.current = true;
    } catch (error) {
      console.error('❌ Erreur lors de l\'initialisation:', error);
      setError('Erreur d\'initialisation');
    } finally {
      setIsConnecting(false);
    }
  }, [building, handleStateChange, handleConnectionChange, handleError]);

  // Extraire les appareils du bâtiment pour la surveillance
  const extractDevicesFromBuilding = useCallback((building: any) => {
    const devices: Array<{
      deviceId: string;
      roomId: string;
      rtuAddress: string;
      coilAddress: string;
    }> = [];

    Object.keys(building.levels).forEach(level => {
      const rooms = building.levels[level as keyof typeof building.levels];
      rooms.forEach((room: any) => {
        room.devices.forEach((device: any) => {
          devices.push({
            deviceId: device.id,
            roomId: room.id,
            rtuAddress: `RTU-${room.id}`,
            coilAddress: `COIL-${device.id}`
          });
        });
      });
    });

    return devices;
  }, []);

  // Envoyer une commande d'appareil
  const sendDeviceCommand = useCallback(async (
    deviceId: string,
    roomId: string,
    action: 'turn_on' | 'turn_off' | 'toggle',
    rtuAddress: string,
    coilAddress: string
  ) => {
    try {
      const success = await realtimeService.sendDeviceCommand(
        deviceId,
        roomId,
        action,
        rtuAddress,
        coilAddress
      );

      if (success) {
        console.log(`✅ Commande envoyée: ${action} -> ${deviceId}`);
        return true;
      } else {
        console.log('❌ Échec de l\'envoi de la commande');
        setError('Impossible d\'envoyer la commande');
        return false;
      }
    } catch (error) {
      console.error('❌ Erreur lors de l\'envoi de la commande:', error);
      setError('Erreur lors de l\'envoi de la commande');
      return false;
    }
  }, []);

  // Tester la connexion
  const testConnection = useCallback(async () => {
    try {
      setIsConnecting(true);
      setError(null);

      const connected = await realtimeService.testConnection();
      
      if (connected) {
        setIsConnected(true);
        setActiveMode(realtimeService.getActiveMode());
        console.log('✅ Test de connexion réussi');
      } else {
        setError('Test de connexion échoué');
        console.log('❌ Test de connexion échoué');
      }

      return connected;
    } catch (error) {
      console.error('❌ Erreur lors du test de connexion:', error);
      setError('Erreur lors du test de connexion');
      return false;
    } finally {
      setIsConnecting(false);
    }
  }, []);

  // Mettre à jour la configuration
  const updateConfig = useCallback(async (newConfig: Partial<RealtimeConfig>) => {
    try {
      const success = await realtimeService.updateConfig(newConfig);
      
      if (success) {
        console.log('✅ Configuration mise à jour');
        setActiveMode(realtimeService.getActiveMode());
      } else {
        setError('Erreur lors de la mise à jour de la configuration');
      }

      return success;
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      setError('Erreur lors de la mise à jour');
      return false;
    }
  }, []);

  // Obtenir les statistiques
  const getStats = useCallback((): RealtimeStats => {
    return realtimeService.getStats();
  }, []);

  // Obtenir la configuration actuelle
  const getCurrentConfig = useCallback((): RealtimeConfig => {
    return realtimeService.getCurrentConfig();
  }, []);

  // Redémarrer la connexion
  const reconnect = useCallback(async () => {
    try {
      setIsConnecting(true);
      setError(null);

      // Arrêter la surveillance actuelle
      realtimeService.stopMonitoring();

      // Réinitialiser
      isInitialized.current = false;

      // Réinitialiser la connexion
      await initializeConnection();

    } catch (error) {
      console.error('❌ Erreur lors de la reconnexion:', error);
      setError('Erreur lors de la reconnexion');
    } finally {
      setIsConnecting(false);
    }
  }, [initializeConnection]);

  // Nettoyer les ressources
  const cleanup = useCallback(() => {
    console.log('🧹 Nettoyage de la connexion temps réel...');
    
    realtimeService.stopMonitoring();
    realtimeService.cleanup();
    
    isInitialized.current = false;
    setIsConnected(false);
    setActiveMode('offline');
    setError(null);
    
    console.log('✅ Nettoyage terminé');
  }, []);

  // Effet pour initialiser la connexion au montage
  useEffect(() => {
    if (!isInitialized.current) {
      initializeConnection();
    }

    return () => {
      cleanup();
    };
  }, [initializeConnection, cleanup]);

  // Effet pour mettre à jour le mode actif
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveMode(realtimeService.getActiveMode());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return {
    // État
    isConnected,
    isConnecting,
    activeMode,
    lastUpdate,
    totalUpdates,
    error,
    
    // Actions
    sendDeviceCommand,
    testConnection,
    updateConfig,
    reconnect,
    cleanup,
    
    // Utilitaires
    getStats,
    getCurrentConfig,
    
    // Mode de connexion
    isWebSocketMode: activeMode === 'websocket',
    isModbusMode: activeMode === 'modbus',
    isOfflineMode: activeMode === 'offline'
  };
};

