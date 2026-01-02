// Service de communication temps réel hybride (Modbus + WebSocket)
import { modbusService, DeviceStateChange, DeviceState } from './modbusService';
import { websocketService, WebSocketConfig, DeviceCommand } from './websocketService';
import { ModbusConfig } from '../types/realDomotique';

export interface RealtimeConfig {
  modbus: ModbusConfig;
  websocket: WebSocketConfig;
  useWebSocket: boolean;
  fallbackToModbus: boolean;
  pollingInterval: number;
}

export interface RealtimeStats {
  modbus: {
    isConnected: boolean;
    queueLength: number;
    isProcessingQueue: boolean;
  };
  websocket: {
    isConnected: boolean;
    reconnectAttempts: number;
    queueLength: number;
  };
  hybrid: {
    activeMode: 'websocket' | 'modbus' | 'offline';
    lastUpdate: Date | null;
    totalUpdates: number;
  };
}

export class RealtimeService {
  private config: RealtimeConfig;
  private isInitialized: boolean = false;
  private stateChangeCallbacks: ((change: DeviceStateChange) => void)[] = [];
  private connectionCallbacks: ((connected: boolean) => void)[] = [];
  private errorCallbacks: ((error: string) => void)[] = [];
  private pollingTimer: NodeJS.Timeout | null = null;
  private lastUpdate: Date | null = null;
  private totalUpdates: number = 0;

  constructor() {
    this.config = {
      modbus: {
        host: '192.168.1.200',
        port: 502,
        timeout: 5000,
        retries: 3
      },
      websocket: {
        url: 'ws://192.168.1.200:8080/ws',
        reconnectInterval: 5000,
        maxReconnectAttempts: 10,
        heartbeatInterval: 30000
      },
      useWebSocket: true,
      fallbackToModbus: true,
      pollingInterval: 2000 // 2 secondes en fallback
    };
  }

  // Initialiser le service
  async initialize(): Promise<boolean> {
    if (this.isInitialized) {
      console.log('⚠️ Service déjà initialisé');
      return true;
    }

    try {
      console.log('🚀 Initialisation du service temps réel...');

      // Configurer les callbacks WebSocket
      this.setupWebSocketCallbacks();

      // Configurer les callbacks Modbus
      this.setupModbusCallbacks();

      // Tenter de se connecter via WebSocket d'abord
      if (this.config.useWebSocket) {
        const wsConnected = await websocketService.connect();
        if (wsConnected) {
          console.log('✅ Connexion WebSocket établie - Mode temps réel activé');
          this.isInitialized = true;
          return true;
        } else {
          console.log('⚠️ Échec de connexion WebSocket, tentative de fallback Modbus...');
        }
      }

      // Fallback vers Modbus si WebSocket échoue
      if (this.config.fallbackToModbus) {
        const modbusConnected = await modbusService.connect();
        if (modbusConnected) {
          console.log('✅ Connexion Modbus établie - Mode polling activé');
          this.startModbusPolling();
          this.isInitialized = true;
          return true;
        }
      }

      console.log('❌ Impossible d\'établir une connexion');
      return false;

    } catch (error) {
      console.error('❌ Erreur lors de l\'initialisation:', error);
      return false;
    }
  }

  // Configurer les callbacks WebSocket
  private setupWebSocketCallbacks(): void {
    websocketService.onStateChange((change: DeviceStateChange) => {
      this.handleStateChange(change);
    });

    websocketService.onConnectionChange((connected: boolean) => {
      this.handleConnectionChange(connected, 'websocket');
    });

    websocketService.onError((error: string) => {
      this.handleError(error, 'websocket');
    });
  }

  // Configurer les callbacks Modbus
  private setupModbusCallbacks(): void {
    modbusService.onStateChange((change: DeviceStateChange) => {
      this.handleStateChange(change);
    });
  }

  // Gérer les changements d'état
  private handleStateChange(change: DeviceStateChange): void {
    this.lastUpdate = new Date();
    this.totalUpdates++;

    console.log(`🔄 Changement d'état traité: ${change.deviceId} ${change.oldState ? 'ON' : 'OFF'} → ${change.newState ? 'ON' : 'OFF'}`);

    // Notifier tous les callbacks
    this.stateChangeCallbacks.forEach(callback => {
      try {
        callback(change);
      } catch (error) {
        console.error('❌ Erreur dans le callback de changement d\'état:', error);
      }
    });
  }

  // Gérer les changements de connexion
  private handleConnectionChange(connected: boolean, source: 'websocket' | 'modbus'): void {
    console.log(`🔌 Connexion ${source}: ${connected ? 'établie' : 'perdue'}`);

    if (connected && source === 'websocket') {
      // WebSocket connecté, arrêter le polling Modbus
      this.stopModbusPolling();
    } else if (!connected && source === 'websocket' && this.config.fallbackToModbus) {
      // WebSocket déconnecté, démarrer le polling Modbus
      this.startModbusPolling();
    }

    // Notifier les callbacks de connexion
    this.connectionCallbacks.forEach(callback => {
      try {
        callback(connected);
      } catch (error) {
        console.error('❌ Erreur dans le callback de connexion:', error);
      }
    });
  }

  // Gérer les erreurs
  private handleError(error: string, source: 'websocket' | 'modbus'): void {
    console.error(`❌ Erreur ${source}:`, error);

    // Notifier les callbacks d'erreur
    this.errorCallbacks.forEach(callback => {
      try {
        callback(`${source.toUpperCase()}: ${error}`);
      } catch (err) {
        console.error('❌ Erreur dans le callback d\'erreur:', err);
      }
    });
  }

  // Démarrer le polling Modbus
  private startModbusPolling(): void {
    if (this.pollingTimer) {
      clearInterval(this.pollingTimer);
    }

    console.log(`🔄 Démarrage du polling Modbus (${this.config.pollingInterval}ms)`);
    
    this.pollingTimer = setInterval(() => {
      this.pollModbusDevices();
    }, this.config.pollingInterval);
  }

  // Arrêter le polling Modbus
  private stopModbusPolling(): void {
    if (this.pollingTimer) {
      clearInterval(this.pollingTimer);
      this.pollingTimer = null;
      console.log('⏹️ Polling Modbus arrêté');
    }
  }

  // Poller les appareils Modbus
  private async pollModbusDevices(): Promise<void> {
    if (!modbusService.getConnectionStatus()) {
      return;
    }

    try {
      // Cette méthode sera appelée par le service Modbus existant
      // qui gère déjà le polling des appareils
      console.log('📡 Polling Modbus en cours...');
    } catch (error) {
      console.error('❌ Erreur lors du polling Modbus:', error);
    }
  }

  // Envoyer une commande d'appareil
  async sendDeviceCommand(deviceId: string, roomId: string, action: 'turn_on' | 'turn_off' | 'toggle', rtuAddress: string, coilAddress: string): Promise<boolean> {
    try {
      // Essayer WebSocket d'abord
      if (websocketService.getConnectionStatus()) {
        const command: DeviceCommand = {
          deviceId,
          roomId,
          action,
          rtuAddress,
          coilAddress
        };

        const success = websocketService.sendDeviceCommand(command);
        if (success) {
          console.log(`📤 Commande envoyée via WebSocket: ${action} -> ${deviceId}`);
          return true;
        }
      }

      // Fallback vers Modbus
      if (modbusService.getConnectionStatus()) {
        const modbusCommand = {
          deviceId,
          action,
          rtuAddress,
          coilAddress,
          timestamp: new Date()
        };

        const success = await modbusService.sendCommand(modbusCommand);
        if (success) {
          console.log(`📤 Commande envoyée via Modbus: ${action} -> ${deviceId}`);
          return true;
        }
      }

      console.log('❌ Impossible d\'envoyer la commande - aucune connexion disponible');
      return false;

    } catch (error) {
      console.error('❌ Erreur lors de l\'envoi de la commande:', error);
      return false;
    }
  }

  // Configurer les appareils à surveiller
  setDevicesToMonitor(devices: Array<{
    deviceId: string;
    roomId: string;
    rtuAddress: string;
    coilAddress: string;
  }>): void {
    // Configurer pour Modbus
    modbusService.setDevicesToMonitor(devices);
    
    console.log(`📡 ${devices.length} appareils configurés pour la surveillance temps réel`);
  }

  // Démarrer la surveillance
  async startMonitoring(): Promise<boolean> {
    if (!this.isInitialized) {
      const initialized = await this.initialize();
      if (!initialized) {
        return false;
      }
    }

    try {
      // Démarrer la surveillance Modbus
      await modbusService.initializeKnownStates();
      modbusService.startStatePolling(this.config.pollingInterval);

      console.log('✅ Surveillance temps réel démarrée');
      return true;
    } catch (error) {
      console.error('❌ Erreur lors du démarrage de la surveillance:', error);
      return false;
    }
  }

  // Arrêter la surveillance
  stopMonitoring(): void {
    console.log('⏹️ Arrêt de la surveillance temps réel...');
    
    // Arrêter le polling Modbus
    this.stopModbusPolling();
    modbusService.stopStatePolling();
    
    // Déconnecter WebSocket
    websocketService.disconnect();
    
    console.log('✅ Surveillance temps réel arrêtée');
  }

  // Mettre à jour la configuration
  async updateConfig(newConfig: Partial<RealtimeConfig>): Promise<boolean> {
    try {
      this.config = { ...this.config, ...newConfig };
      
      // Mettre à jour la configuration Modbus
      await modbusService.updateConfig(this.config.modbus);
      
      // Mettre à jour la configuration WebSocket
      websocketService.updateConfig(this.config.websocket);
      
      console.log('✅ Configuration temps réel mise à jour');
      return true;
    } catch (error) {
      console.error('❌ Erreur lors de la mise à jour de la configuration:', error);
      return false;
    }
  }

  // Callbacks
  onStateChange(callback: (change: DeviceStateChange) => void): void {
    this.stateChangeCallbacks.push(callback);
  }

  removeStateChangeCallback(callback: (change: DeviceStateChange) => void): void {
    const index = this.stateChangeCallbacks.indexOf(callback);
    if (index > -1) {
      this.stateChangeCallbacks.splice(index, 1);
    }
  }

  onConnectionChange(callback: (connected: boolean) => void): void {
    this.connectionCallbacks.push(callback);
  }

  removeConnectionCallback(callback: (connected: boolean) => void): void {
    const index = this.connectionCallbacks.indexOf(callback);
    if (index > -1) {
      this.connectionCallbacks.splice(index, 1);
    }
  }

  onError(callback: (error: string) => void): void {
    this.errorCallbacks.push(callback);
  }

  removeErrorCallback(callback: (error: string) => void): void {
    const index = this.errorCallbacks.indexOf(callback);
    if (index > -1) {
      this.errorCallbacks.splice(index, 1);
    }
  }

  // Obtenir le statut de connexion
  getConnectionStatus(): boolean {
    return websocketService.getConnectionStatus() || modbusService.getConnectionStatus();
  }

  // Obtenir le mode actif
  getActiveMode(): 'websocket' | 'modbus' | 'offline' {
    if (websocketService.getConnectionStatus()) {
      return 'websocket';
    } else if (modbusService.getConnectionStatus()) {
      return 'modbus';
    } else {
      return 'offline';
    }
  }

  // Obtenir les statistiques
  getStats(): RealtimeStats {
    return {
      modbus: modbusService.getConnectionStats(),
      websocket: websocketService.getStats(),
      hybrid: {
        activeMode: this.getActiveMode(),
        lastUpdate: this.lastUpdate,
        totalUpdates: this.totalUpdates
      }
    };
  }

  // Obtenir la configuration actuelle
  getCurrentConfig(): RealtimeConfig {
    return { ...this.config };
  }

  // Tester la connexion
  async testConnection(): Promise<boolean> {
    try {
      // Tester WebSocket
      if (this.config.useWebSocket) {
        const wsConnected = await websocketService.connect();
        if (wsConnected) {
          return true;
        }
      }

      // Tester Modbus
      if (this.config.fallbackToModbus) {
        const modbusConnected = await modbusService.connect();
        if (modbusConnected) {
          return true;
        }
      }

      return false;
    } catch (error) {
      console.error('❌ Erreur lors du test de connexion:', error);
      return false;
    }
  }

  // Nettoyer les ressources
  cleanup(): void {
    console.log('🧹 Nettoyage du service temps réel...');
    
    this.stopMonitoring();
    
    // Nettoyer les callbacks
    this.stateChangeCallbacks = [];
    this.connectionCallbacks = [];
    this.errorCallbacks = [];
    
    this.isInitialized = false;
    console.log('✅ Nettoyage terminé');
  }
}

// Instance singleton du service temps réel
export const realtimeService = new RealtimeService();

