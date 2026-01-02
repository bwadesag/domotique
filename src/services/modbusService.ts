// Service Modbus pour communiquer avec le système Robuste A 5189
import { ModbusConfig, ModbusCommand, ModbusResponse } from '../types/realDomotique';

// Types pour la détection automatique
export interface DeviceStateChange {
  deviceId: string;
  roomId: string;
  oldState: boolean;
  newState: boolean;
  timestamp: Date;
  source: 'manual' | 'app' | 'unknown';
}

export interface DeviceState {
  deviceId: string;
  isOn: boolean;
  timestamp: Date;
  rtuAddress: string;
  coilAddress: string;
}

export class ModbusService {
  private isConnected: boolean = false;
  private config: ModbusConfig;
  private commandQueue: ModbusCommand[] = [];
  private isProcessingQueue: boolean = false;
  
  // Système de détection automatique
  private pollingInterval: NodeJS.Timeout | null = null;
  private pollingEnabled: boolean = false;
  private pollingIntervalMs: number = 5000; // 5 secondes par défaut
  private lastKnownStates: Map<string, boolean> = new Map();
  private stateChangeCallbacks: ((change: DeviceStateChange) => void)[] = [];
  private devicesToMonitor: Array<{
    deviceId: string;
    roomId: string;
    rtuAddress: string;
    coilAddress: string;
  }> = [];

  constructor() {
    this.config = {
      host: '192.168.1.200', // Remplacez par l'IP de votre système Modbus
      port: 502,
      timeout: 5000,
      retries: 3
    };
  }

  // Ajouter un callback pour les changements d'état
  onStateChange(callback: (change: DeviceStateChange) => void): void {
    this.stateChangeCallbacks.push(callback);
  }

  // Retirer un callback
  removeStateChangeCallback(callback: (change: DeviceStateChange) => void): void {
    const index = this.stateChangeCallbacks.indexOf(callback);
    if (index > -1) {
      this.stateChangeCallbacks.splice(index, 1);
    }
  }

  // Configurer les appareils à surveiller
  setDevicesToMonitor(devices: Array<{
    deviceId: string;
    roomId: string;
    rtuAddress: string;
    coilAddress: string;
  }>): void {
    this.devicesToMonitor = devices;
    console.log(`📡 ${devices.length} appareils configurés pour la surveillance automatique`);
  }

  // Démarrer la surveillance automatique
  startStatePolling(intervalMs: number = 5000): void {
    if (this.pollingEnabled) {
      console.log('⚠️ Surveillance déjà active');
      return;
    }

    this.pollingIntervalMs = intervalMs;
    this.pollingEnabled = true;
    
    console.log(`🔄 Démarrage de la surveillance automatique (${intervalMs}ms)`);
    
    this.pollingInterval = setInterval(() => {
      this.pollDeviceStates();
    }, intervalMs);
  }

  // Arrêter la surveillance automatique
  stopStatePolling(): void {
    if (this.pollingInterval) {
      clearInterval(this.pollingInterval);
      this.pollingInterval = null;
    }
    this.pollingEnabled = false;
    console.log('⏹️ Surveillance automatique arrêtée');
  }

  // Polling automatique des états des appareils
  private async pollDeviceStates(): Promise<void> {
    if (!this.isConnected || this.devicesToMonitor.length === 0) {
      return;
    }

    console.log(`📡 Vérification automatique de ${this.devicesToMonitor.length} appareils...`);

    for (const device of this.devicesToMonitor) {
      try {
        const currentState = await this.readDeviceState(
          device.deviceId,
          device.rtuAddress,
          device.coilAddress
        );

        const lastState = this.lastKnownStates.get(device.deviceId);
        
        // Détecter un changement d'état
        if (lastState !== undefined && lastState !== currentState.isOn) {
          const change: DeviceStateChange = {
            deviceId: device.deviceId,
            roomId: device.roomId,
            oldState: lastState,
            newState: currentState.isOn,
            timestamp: currentState.timestamp,
            source: 'manual' // Changement détecté = probablement manuel
          };

          console.log(`🔄 Changement détecté: ${device.deviceId} ${lastState ? 'ON' : 'OFF'} → ${currentState.isOn ? 'ON' : 'OFF'}`);
          
          // Notifier tous les callbacks
          this.stateChangeCallbacks.forEach(callback => {
            try {
              callback(change);
            } catch (error) {
              console.error('❌ Erreur dans le callback de changement d\'état:', error);
            }
          });
        }

        // Mettre à jour l'état connu
        this.lastKnownStates.set(device.deviceId, currentState.isOn);

      } catch (error) {
        console.error(`❌ Erreur lors de la lecture de l'état de ${device.deviceId}:`, error);
      }
    }
  }

  // Initialiser les états connus (appelé au démarrage)
  async initializeKnownStates(): Promise<void> {
    if (!this.isConnected || this.devicesToMonitor.length === 0) {
      return;
    }

    console.log('🔍 Initialisation des états connus...');

    for (const device of this.devicesToMonitor) {
      try {
        const state = await this.readDeviceState(
          device.deviceId,
          device.rtuAddress,
          device.coilAddress
        );
        
        this.lastKnownStates.set(device.deviceId, state.isOn);
        console.log(`📝 État initial ${device.deviceId}: ${state.isOn ? 'ON' : 'OFF'}`);
      } catch (error) {
        console.error(`❌ Erreur lors de l'initialisation de ${device.deviceId}:`, error);
      }
    }
  }

  // Mettre à jour l'état connu après une commande de l'app
  updateKnownState(deviceId: string, newState: boolean): void {
    this.lastKnownStates.set(deviceId, newState);
    console.log(`📝 État mis à jour ${deviceId}: ${newState ? 'ON' : 'OFF'}`);
  }

  // Obtenir les statistiques de surveillance
  getPollingStats() {
    return {
      isPolling: this.pollingEnabled,
      intervalMs: this.pollingIntervalMs,
      devicesMonitored: this.devicesToMonitor.length,
      knownStates: Object.fromEntries(this.lastKnownStates),
      callbacksCount: this.stateChangeCallbacks.length
    };
  }

  // Se connecter au système Modbus
  async connect(): Promise<boolean> {
    try {
      console.log('🔌 Tentative de connexion Modbus...');
      
      // Simulation de connexion
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Simuler une connexion réussie (en production, utilisez une vraie bibliothèque Modbus)
      this.isConnected = Math.random() > 0.3; // 70% de chance de succès
      
      if (this.isConnected) {
        console.log('✅ Connexion Modbus établie');
        // Traiter la file d'attente si il y en a une
        this.processCommandQueue();
      } else {
        console.log('❌ Échec de la connexion Modbus');
      }
      
      return this.isConnected;
    } catch (error) {
      console.error('❌ Erreur lors de la connexion Modbus:', error);
      this.isConnected = false;
      return false;
    }
  }

  // Se déconnecter du système Modbus
  async disconnect(): Promise<void> {
    try {
      console.log('🔌 Déconnexion Modbus...');
      this.isConnected = false;
      console.log('✅ Déconnexion Modbus réussie');
    } catch (error) {
      console.error('❌ Erreur lors de la déconnexion Modbus:', error);
    }
  }

  // Envoyer une commande
  async sendCommand(command: ModbusCommand): Promise<boolean> {
    if (!this.isConnected) {
      console.log('📋 Commande ajoutée à la file d\'attente (Modbus déconnecté)');
      this.commandQueue.push(command);
      return true; // Retourner true car la commande est acceptée
    }

    try {
      console.log(`📤 Envoi commande: ${command.action} -> ${command.deviceId}`);
      
      // Simulation d'envoi de commande
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Simuler un succès (en production, utilisez une vraie bibliothèque Modbus)
      const success = Math.random() > 0.1; // 90% de chance de succès
      
      if (success) {
        console.log('✅ Commande envoyée avec succès');
      } else {
        console.log('❌ Échec de l\'envoi de commande');
      }
      
      return success;
    } catch (error) {
      console.error('❌ Erreur lors de l\'envoi de commande:', error);
      return false;
    }
  }

  // Traiter la file d'attente de commandes
  private async processCommandQueue(): Promise<void> {
    if (this.isProcessingQueue || this.commandQueue.length === 0) {
      return;
    }

    this.isProcessingQueue = true;
    console.log(`📋 Traitement de ${this.commandQueue.length} commandes en attente...`);

    while (this.commandQueue.length > 0 && this.isConnected) {
      const command = this.commandQueue.shift();
      if (command) {
        try {
          await this.sendCommand(command);
          await new Promise(resolve => setTimeout(resolve, 100)); // Délai entre les commandes
        } catch (error) {
          console.error('❌ Erreur lors du traitement de la commande en attente:', error);
        }
      }
    }

    this.isProcessingQueue = false;
    console.log('✅ File d\'attente traitée');
  }

  // Obtenir le statut de connexion
  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  // Obtenir les statistiques de connexion
  getConnectionStats() {
    return {
      isConnected: this.isConnected,
      queueLength: this.commandQueue.length,
      isProcessingQueue: this.isProcessingQueue,
      config: this.config
    };
  }

  // Mettre à jour la configuration
  async updateConfig(newConfig: ModbusConfig): Promise<boolean> {
    try {
      console.log('🔄 Mise à jour de la configuration Modbus...');
      if (this.isConnected) {
        await this.disconnect();
      }
      this.config = { ...newConfig };
      console.log(`📝 Nouvelle configuration: ${this.config.host}:${this.config.port}`);
      const connected = await this.connect();
      if (connected) {
        console.log('✅ Reconfiguration Modbus réussie');
      } else {
        console.log('❌ Échec de la reconfiguration Modbus');
      }
      return connected;
    } catch (error) {
      console.error('❌ Erreur lors de la reconfiguration:', error);
      return false;
    }
  }

  // Obtenir la configuration actuelle
  getCurrentConfig(): ModbusConfig {
    return { ...this.config };
  }

  // Vider la file d'attente
  clearCommandQueue(): void {
    this.commandQueue = [];
    console.log('🗑️ File d\'attente vidée');
  }

  // Obtenir le nombre de commandes en attente
  getQueueLength(): number {
    return this.commandQueue.length;
  }

  // Lire l'état d'un appareil
  async readDeviceState(deviceId: string, rtuAddress: string, coilAddress: string): Promise<any> {
    if (!this.isConnected) {
      throw new Error('Non connecté au système Modbus');
    }

    try {
      console.log(`📖 Lecture état: ${deviceId} sur ${rtuAddress} - ${coilAddress}`);
      
      // Simulation de lecture pour le moment
      // En production, utilisez la bibliothèque Modbus pour lire l'état
      
      // Simuler un délai de lecture
      await new Promise(resolve => setTimeout(resolve, 300));
      
      // Simuler un état aléatoire pour la démonstration
      const randomState = Math.random() > 0.5;
      
      return {
        isOn: randomState,
        timestamp: new Date(),
        deviceId,
        rtuAddress,
        coilAddress
      };
    } catch (error) {
      console.error('❌ Erreur lecture Modbus:', error);
      throw error;
    }
  }

  // Tester la connexion
  async ping(): Promise<boolean> {
    if (!this.isConnected) {
      return false;
    }

    try {
      console.log('🏓 Test de connexion Modbus...');
      await new Promise(resolve => setTimeout(resolve, 200));
      return Math.random() > 0.1; // 90% de chance de succès
    } catch (error) {
      console.error('❌ Erreur lors du test de connexion:', error);
      return false;
    }
  }
}

export const modbusService = new ModbusService();
