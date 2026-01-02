// Service WebSocket pour la communication temps réel
import { DeviceStateChange, DeviceState } from './modbusService';

export interface WebSocketConfig {
  url: string;
  reconnectInterval: number;
  maxReconnectAttempts: number;
  heartbeatInterval: number;
}

export interface WebSocketMessage {
  type: 'device_state_change' | 'device_command' | 'heartbeat' | 'connection_status' | 'error';
  data: any;
  timestamp: Date;
  deviceId?: string;
  roomId?: string;
}

export interface DeviceCommand {
  deviceId: string;
  roomId: string;
  action: 'turn_on' | 'turn_off' | 'toggle';
  rtuAddress: string;
  coilAddress: string;
}

export class WebSocketService {
  private ws: WebSocket | null = null;
  private config: WebSocketConfig;
  private isConnected: boolean = false;
  private reconnectAttempts: number = 0;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private heartbeatTimer: NodeJS.Timeout | null = null;
  private messageQueue: WebSocketMessage[] = [];
  private isProcessingQueue: boolean = false;

  // Callbacks pour les événements
  private stateChangeCallbacks: ((change: DeviceStateChange) => void)[] = [];
  private connectionCallbacks: ((connected: boolean) => void)[] = [];
  private errorCallbacks: ((error: string) => void)[] = [];

  constructor() {
    this.config = {
      url: 'ws://192.168.1.200:8080/ws', // URL de votre serveur WebSocket
      reconnectInterval: 5000, // 5 secondes
      maxReconnectAttempts: 10,
      heartbeatInterval: 30000 // 30 secondes
    };
  }

  // Configuration par défaut pour développement local
  private getDefaultConfig(): WebSocketConfig {
    return {
      url: 'ws://localhost:8080/ws', // Pour le développement local
      reconnectInterval: 3000,
      maxReconnectAttempts: 5,
      heartbeatInterval: 20000
    };
  }

  // Mettre à jour la configuration
  updateConfig(newConfig: Partial<WebSocketConfig>): void {
    this.config = { ...this.config, ...newConfig };
    console.log('🔧 Configuration WebSocket mise à jour:', this.config);
  }

  // Se connecter au serveur WebSocket
  async connect(): Promise<boolean> {
    try {
      console.log('🔌 Tentative de connexion WebSocket...');
      
      // Fermer la connexion existante si elle existe
      if (this.ws) {
        this.ws.close();
      }

      // Créer une nouvelle connexion WebSocket
      this.ws = new WebSocket(this.config.url);

      // Gérer les événements WebSocket
      this.setupEventHandlers();

      return new Promise((resolve) => {
        const timeout = setTimeout(() => {
          console.log('⏰ Timeout de connexion WebSocket');
          resolve(false);
        }, 10000); // 10 secondes de timeout

        this.ws!.onopen = () => {
          clearTimeout(timeout);
          this.handleConnectionOpen();
          resolve(true);
        };

        this.ws!.onerror = (error) => {
          clearTimeout(timeout);
          this.handleConnectionError(error);
          resolve(false);
        };
      });

    } catch (error) {
      console.error('❌ Erreur lors de la connexion WebSocket:', error);
      this.handleConnectionError(error);
      return false;
    }
  }

  // Configurer les gestionnaires d'événements WebSocket
  private setupEventHandlers(): void {
    if (!this.ws) return;

    this.ws.onopen = () => this.handleConnectionOpen();
    this.ws.onclose = () => this.handleConnectionClose();
    this.ws.onerror = (error) => this.handleConnectionError(error);
    this.ws.onmessage = (event) => this.handleMessage(event);
  }

  // Gérer l'ouverture de connexion
  private handleConnectionOpen(): void {
    console.log('✅ Connexion WebSocket établie');
    this.isConnected = true;
    this.reconnectAttempts = 0;
    
    // Démarrer le heartbeat
    this.startHeartbeat();
    
    // Traiter la file d'attente de messages
    this.processMessageQueue();
    
    // Notifier les callbacks de connexion
    this.connectionCallbacks.forEach(callback => {
      try {
        callback(true);
      } catch (error) {
        console.error('❌ Erreur dans le callback de connexion:', error);
      }
    });
  }

  // Gérer la fermeture de connexion
  private handleConnectionClose(): void {
    console.log('🔌 Connexion WebSocket fermée');
    this.isConnected = false;
    this.stopHeartbeat();
    
    // Notifier les callbacks de connexion
    this.connectionCallbacks.forEach(callback => {
      try {
        callback(false);
      } catch (error) {
        console.error('❌ Erreur dans le callback de déconnexion:', error);
      }
    });

    // Tenter de se reconnecter
    this.scheduleReconnect();
  }

  // Gérer les erreurs de connexion
  private handleConnectionError(error: any): void {
    console.error('❌ Erreur WebSocket:', error);
    this.isConnected = false;
    this.stopHeartbeat();
    
    // Notifier les callbacks d'erreur
    this.errorCallbacks.forEach(callback => {
      try {
        callback(error.message || 'Erreur de connexion WebSocket');
      } catch (err) {
        console.error('❌ Erreur dans le callback d\'erreur:', err);
      }
    });

    // Tenter de se reconnecter
    this.scheduleReconnect();
  }

  // Gérer les messages reçus
  private handleMessage(event: MessageEvent): void {
    try {
      const message: WebSocketMessage = JSON.parse(event.data);
      console.log('📨 Message WebSocket reçu:', message.type);

      switch (message.type) {
        case 'device_state_change':
          this.handleDeviceStateChange(message.data);
          break;
        case 'heartbeat':
          console.log('💓 Heartbeat reçu');
          break;
        case 'connection_status':
          console.log('📊 Statut de connexion:', message.data);
          break;
        case 'error':
          console.error('❌ Erreur du serveur:', message.data);
          this.errorCallbacks.forEach(callback => {
            try {
              callback(message.data);
            } catch (err) {
              console.error('❌ Erreur dans le callback d\'erreur:', err);
            }
          });
          break;
        default:
          console.log('📨 Message non reconnu:', message.type);
      }
    } catch (error) {
      console.error('❌ Erreur lors du parsing du message:', error);
    }
  }

  // Gérer les changements d'état des appareils
  private handleDeviceStateChange(data: any): void {
    const change: DeviceStateChange = {
      deviceId: data.deviceId,
      roomId: data.roomId,
      oldState: data.oldState,
      newState: data.newState,
      timestamp: new Date(data.timestamp),
      source: data.source || 'manual'
    };

    console.log(`🔄 Changement d'état reçu: ${change.deviceId} ${change.oldState ? 'ON' : 'OFF'} → ${change.newState ? 'ON' : 'OFF'}`);

    // Notifier tous les callbacks
    this.stateChangeCallbacks.forEach(callback => {
      try {
        callback(change);
      } catch (error) {
        console.error('❌ Erreur dans le callback de changement d\'état:', error);
      }
    });
  }

  // Programmer une reconnexion
  private scheduleReconnect(): void {
    if (this.reconnectAttempts >= this.config.maxReconnectAttempts) {
      console.log('❌ Nombre maximum de tentatives de reconnexion atteint');
      return;
    }

    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }

    this.reconnectAttempts++;
    const delay = this.config.reconnectInterval * this.reconnectAttempts;

    console.log(`🔄 Reconnexion dans ${delay}ms (tentative ${this.reconnectAttempts}/${this.config.maxReconnectAttempts})`);

    this.reconnectTimer = setTimeout(() => {
      this.connect();
    }, delay);
  }

  // Démarrer le heartbeat
  private startHeartbeat(): void {
    this.stopHeartbeat();
    
    this.heartbeatTimer = setInterval(() => {
      if (this.isConnected) {
        this.sendMessage({
          type: 'heartbeat',
          data: { timestamp: new Date().toISOString() },
          timestamp: new Date()
        });
      }
    }, this.config.heartbeatInterval);
  }

  // Arrêter le heartbeat
  private stopHeartbeat(): void {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
  }

  // Envoyer un message
  sendMessage(message: WebSocketMessage): boolean {
    if (!this.isConnected || !this.ws) {
      console.log('📋 Message ajouté à la file d\'attente (WebSocket déconnecté)');
      this.messageQueue.push(message);
      return true;
    }

    try {
      this.ws.send(JSON.stringify(message));
      console.log(`📤 Message envoyé: ${message.type}`);
      return true;
    } catch (error) {
      console.error('❌ Erreur lors de l\'envoi du message:', error);
      this.messageQueue.push(message);
      return false;
    }
  }

  // Envoyer une commande d'appareil
  sendDeviceCommand(command: DeviceCommand): boolean {
    const message: WebSocketMessage = {
      type: 'device_command',
      data: command,
      timestamp: new Date(),
      deviceId: command.deviceId,
      roomId: command.roomId
    };

    return this.sendMessage(message);
  }

  // Traiter la file d'attente de messages
  private async processMessageQueue(): Promise<void> {
    if (this.isProcessingQueue || this.messageQueue.length === 0) {
      return;
    }

    this.isProcessingQueue = true;
    console.log(`📋 Traitement de ${this.messageQueue.length} messages en attente...`);

    while (this.messageQueue.length > 0 && this.isConnected) {
      const message = this.messageQueue.shift();
      if (message) {
        try {
          this.sendMessage(message);
          await new Promise(resolve => setTimeout(resolve, 100)); // Délai entre les messages
        } catch (error) {
          console.error('❌ Erreur lors du traitement du message en attente:', error);
        }
      }
    }

    this.isProcessingQueue = false;
    console.log('✅ File d\'attente de messages traitée');
  }

  // Se déconnecter
  disconnect(): void {
    console.log('🔌 Déconnexion WebSocket...');
    
    this.stopHeartbeat();
    
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }

    this.isConnected = false;
    this.reconnectAttempts = 0;
    console.log('✅ Déconnexion WebSocket réussie');
  }

  // Ajouter un callback pour les changements d'état
  onStateChange(callback: (change: DeviceStateChange) => void): void {
    this.stateChangeCallbacks.push(callback);
  }

  // Retirer un callback de changement d'état
  removeStateChangeCallback(callback: (change: DeviceStateChange) => void): void {
    const index = this.stateChangeCallbacks.indexOf(callback);
    if (index > -1) {
      this.stateChangeCallbacks.splice(index, 1);
    }
  }

  // Ajouter un callback pour les changements de connexion
  onConnectionChange(callback: (connected: boolean) => void): void {
    this.connectionCallbacks.push(callback);
  }

  // Retirer un callback de connexion
  removeConnectionCallback(callback: (connected: boolean) => void): void {
    const index = this.connectionCallbacks.indexOf(callback);
    if (index > -1) {
      this.connectionCallbacks.splice(index, 1);
    }
  }

  // Ajouter un callback pour les erreurs
  onError(callback: (error: string) => void): void {
    this.errorCallbacks.push(callback);
  }

  // Retirer un callback d'erreur
  removeErrorCallback(callback: (error: string) => void): void {
    const index = this.errorCallbacks.indexOf(callback);
    if (index > -1) {
      this.errorCallbacks.splice(index, 1);
    }
  }

  // Obtenir le statut de connexion
  getConnectionStatus(): boolean {
    return this.isConnected;
  }

  // Obtenir les statistiques
  getStats() {
    return {
      isConnected: this.isConnected,
      reconnectAttempts: this.reconnectAttempts,
      queueLength: this.messageQueue.length,
      isProcessingQueue: this.isProcessingQueue,
      config: this.config,
      callbacksCount: {
        stateChange: this.stateChangeCallbacks.length,
        connection: this.connectionCallbacks.length,
        error: this.errorCallbacks.length
      }
    };
  }

  // Vider la file d'attente
  clearMessageQueue(): void {
    this.messageQueue = [];
    console.log('🗑️ File d\'attente de messages vidée');
  }
}

// Instance singleton du service WebSocket
export const websocketService = new WebSocketService();

