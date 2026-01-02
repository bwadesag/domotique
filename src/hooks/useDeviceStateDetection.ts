import { useEffect, useCallback, useRef } from 'react';
import { Alert } from 'react-native';
import { modbusService, DeviceStateChange } from '../services/modbusService';
import { Building, Room, LightDevice } from '../types/realDomotique';

interface UseDeviceStateDetectionProps {
  building: Building;
  setBuilding: (building: Building | ((prev: Building) => Building)) => void;
  isModbusConnected: boolean;
}

export const useDeviceStateDetection = ({
  building,
  setBuilding,
  isModbusConnected
}: UseDeviceStateDetectionProps) => {
  const isInitialized = useRef(false);

  // Callback pour gérer les changements d'état détectés
  const handleStateChange = useCallback((change: DeviceStateChange) => {
    console.log(`🔄 Changement d'état détecté: ${change.deviceId} dans ${change.roomId}`);
    
    // Mettre à jour l'état de l'application
    setBuilding(prevBuilding => {
      const newBuilding = { ...prevBuilding };
      
      // Parcourir tous les niveaux pour trouver l'appareil
      Object.keys(newBuilding.levels).forEach(level => {
        const rooms = newBuilding.levels[level as keyof typeof newBuilding.levels];
        const roomIndex = rooms.findIndex(room => room.id === change.roomId);
        
        if (roomIndex !== -1) {
          const deviceIndex = rooms[roomIndex].devices.findIndex(device => device.id === change.deviceId);
          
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
  }, [setBuilding]);

  // Configurer les appareils à surveiller
  const setupDeviceMonitoring = useCallback(() => {
    const devicesToMonitor: Array<{
      deviceId: string;
      roomId: string;
      rtuAddress: string;
      coilAddress: string;
    }> = [];

    // Extraire tous les appareils du bâtiment
    Object.keys(building.levels).forEach(level => {
      const rooms = building.levels[level as keyof typeof building.levels];
      rooms.forEach(room => {
        room.devices.forEach(device => {
          // Pour la simulation, utiliser des adresses fictives
          // En production, ces adresses viendraient de la configuration réelle
          devicesToMonitor.push({
            deviceId: device.id,
            roomId: room.id,
            rtuAddress: `RTU-${room.id}`,
            coilAddress: `COIL-${device.id}`
          });
        });
      });
    });

    // Configurer le service Modbus
    modbusService.setDevicesToMonitor(devicesToMonitor);
    
    console.log(`📡 ${devicesToMonitor.length} appareils configurés pour la surveillance`);
  }, [building]);

  // Démarrer la surveillance automatique
  const startMonitoring = useCallback(async () => {
    if (!isModbusConnected) {
      console.log('⚠️ Surveillance non démarrée - Modbus non connecté');
      return;
    }

    try {
      // Configurer les appareils à surveiller
      setupDeviceMonitoring();
      
      // Initialiser les états connus
      await modbusService.initializeKnownStates();
      
      // Démarrer le polling
      modbusService.startStatePolling(5000); // 5 secondes
      
      // Ajouter le callback pour les changements
      modbusService.onStateChange(handleStateChange);
      
      console.log('✅ Surveillance automatique démarrée');
    } catch (error) {
      console.error('❌ Erreur lors du démarrage de la surveillance:', error);
    }
  }, [isModbusConnected, setupDeviceMonitoring, handleStateChange]);

  // Arrêter la surveillance
  const stopMonitoring = useCallback(() => {
    modbusService.stopStatePolling();
    modbusService.removeStateChangeCallback(handleStateChange);
    console.log('⏹️ Surveillance automatique arrêtée');
  }, [handleStateChange]);

  // Mettre à jour l'état connu après une action de l'utilisateur
  const updateDeviceStateAfterAction = useCallback((deviceId: string, newState: boolean) => {
    modbusService.updateKnownState(deviceId, newState);
  }, []);

  // Obtenir les statistiques de surveillance
  const getMonitoringStats = useCallback(() => {
    return modbusService.getPollingStats();
  }, []);

  // Initialisation et gestion du cycle de vie
  useEffect(() => {
    if (!isInitialized.current && isModbusConnected) {
      isInitialized.current = true;
      startMonitoring();
    }

    return () => {
      if (isInitialized.current) {
        stopMonitoring();
        isInitialized.current = false;
      }
    };
  }, [isModbusConnected, startMonitoring, stopMonitoring]);

  // Redémarrer la surveillance si la connexion Modbus change
  useEffect(() => {
    if (isModbusConnected && !isInitialized.current) {
      startMonitoring();
    } else if (!isModbusConnected && isInitialized.current) {
      stopMonitoring();
      isInitialized.current = false;
    }
  }, [isModbusConnected, startMonitoring, stopMonitoring]);

  return {
    startMonitoring,
    stopMonitoring,
    updateDeviceStateAfterAction,
    getMonitoringStats,
    isMonitoringActive: () => modbusService.getPollingStats().isPolling
  };
};
