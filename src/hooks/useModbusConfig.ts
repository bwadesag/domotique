import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { ModbusConfig } from '../types/realDomotique';
import { modbusService } from '../services/modbusService';

const MODBUS_CONFIG_KEY = '@modbus_config';

// Configuration par défaut
const defaultConfig: ModbusConfig = {
  host: '192.168.1.200',
  port: 502,
  timeout: 5000,
  retries: 3
};

export const useModbusConfig = () => {
  const [config, setConfig] = useState<ModbusConfig>(defaultConfig);
  const [isLoading, setIsLoading] = useState(true);
  const [isConnected, setIsConnected] = useState(false);

  // Charger la configuration sauvegardée au démarrage
  useEffect(() => {
    loadConfig();
  }, []);

  // Charger la configuration depuis AsyncStorage
  const loadConfig = async () => {
    try {
      setIsLoading(true);
      const savedConfig = await AsyncStorage.getItem(MODBUS_CONFIG_KEY);
      
      if (savedConfig) {
        const parsedConfig = JSON.parse(savedConfig);
        setConfig(parsedConfig);
        console.log('📂 Configuration Modbus chargée:', parsedConfig);
      } else {
        // Utiliser la configuration par défaut si aucune sauvegarde
        setConfig(defaultConfig);
        await saveConfig(defaultConfig);
        console.log('📂 Configuration Modbus par défaut utilisée');
      }
    } catch (error) {
      console.error('❌ Erreur lors du chargement de la configuration:', error);
      setConfig(defaultConfig);
    } finally {
      setIsLoading(false);
    }
  };

  // Sauvegarder la configuration
  const saveConfig = async (newConfig: ModbusConfig) => {
    try {
      await AsyncStorage.setItem(MODBUS_CONFIG_KEY, JSON.stringify(newConfig));
      console.log('💾 Configuration Modbus sauvegardée');
    } catch (error) {
      console.error('❌ Erreur lors de la sauvegarde:', error);
    }
  };

  // Mettre à jour la configuration et reconnecter
  const updateConfig = async (newConfig: ModbusConfig) => {
    try {
      setIsLoading(true);
      console.log('🔄 Mise à jour de la configuration Modbus...');
      
      // Sauvegarder la nouvelle configuration
      await saveConfig(newConfig);
      
      // Mettre à jour l'état local
      setConfig(newConfig);
      
      // Reconfigurer le service Modbus
      const connected = await modbusService.updateConfig(newConfig);
      setIsConnected(connected);
      
      if (connected) {
        console.log('✅ Configuration Modbus mise à jour avec succès');
      } else {
        console.log('⚠️ Configuration mise à jour mais connexion échouée');
      }
      
      return connected;
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour:', error);
      setIsConnected(false);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Tester la connexion avec la configuration actuelle
  const testConnection = async () => {
    try {
      setIsLoading(true);
      const connected = await modbusService.connect();
      setIsConnected(connected);
      
      if (connected) {
        console.log('✅ Test de connexion Modbus réussi');
      } else {
        console.log('❌ Test de connexion Modbus échoué');
      }
      
      return connected;
    } catch (error) {
      console.error('❌ Erreur lors du test de connexion:', error);
      setIsConnected(false);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // Réinitialiser à la configuration par défaut
  const resetToDefault = async () => {
    return await updateConfig(defaultConfig);
  };

  // Obtenir les statistiques de connexion
  const getConnectionStats = () => {
    return modbusService.getConnectionStats();
  };

  return {
    config,
    isLoading,
    isConnected,
    updateConfig,
    testConnection,
    resetToDefault,
    getConnectionStats,
    loadConfig
  };
};
