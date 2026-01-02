// Utilitaire de test pour la connexion temps réel
import { realtimeService } from '../services/realtimeService';
import { websocketService } from '../services/websocketService';
import { modbusService } from '../services/modbusService';

export class RealtimeTester {
  private testResults: any[] = [];

  // Tester la connexion WebSocket
  async testWebSocketConnection(): Promise<boolean> {
    console.log('🧪 Test de connexion WebSocket...');
    
    try {
      const connected = await websocketService.connect();
      
      if (connected) {
        console.log('✅ WebSocket: Connexion réussie');
        this.testResults.push({
          test: 'WebSocket Connection',
          status: 'success',
          message: 'Connexion WebSocket établie'
        });
        return true;
      } else {
        console.log('❌ WebSocket: Échec de connexion');
        this.testResults.push({
          test: 'WebSocket Connection',
          status: 'failed',
          message: 'Impossible de se connecter au serveur WebSocket'
        });
        return false;
      }
    } catch (error) {
      console.error('❌ WebSocket: Erreur:', error);
      this.testResults.push({
        test: 'WebSocket Connection',
        status: 'error',
        message: `Erreur: ${error}`
      });
      return false;
    }
  }

  // Tester la connexion Modbus
  async testModbusConnection(): Promise<boolean> {
    console.log('🧪 Test de connexion Modbus...');
    
    try {
      const connected = await modbusService.connect();
      
      if (connected) {
        console.log('✅ Modbus: Connexion réussie');
        this.testResults.push({
          test: 'Modbus Connection',
          status: 'success',
          message: 'Connexion Modbus établie'
        });
        return true;
      } else {
        console.log('❌ Modbus: Échec de connexion');
        this.testResults.push({
          test: 'Modbus Connection',
          status: 'failed',
          message: 'Impossible de se connecter au système Modbus'
        });
        return false;
      }
    } catch (error) {
      console.error('❌ Modbus: Erreur:', error);
      this.testResults.push({
        test: 'Modbus Connection',
        status: 'error',
        message: `Erreur: ${error}`
      });
      return false;
    }
  }

  // Tester le service hybride
  async testRealtimeService(): Promise<boolean> {
    console.log('🧪 Test du service temps réel...');
    
    try {
      const connected = await realtimeService.initialize();
      
      if (connected) {
        console.log('✅ Service Temps Réel: Initialisation réussie');
        this.testResults.push({
          test: 'Realtime Service',
          status: 'success',
          message: 'Service temps réel initialisé avec succès'
        });
        return true;
      } else {
        console.log('❌ Service Temps Réel: Échec d\'initialisation');
        this.testResults.push({
          test: 'Realtime Service',
          status: 'failed',
          message: 'Impossible d\'initialiser le service temps réel'
        });
        return false;
      }
    } catch (error) {
      console.error('❌ Service Temps Réel: Erreur:', error);
      this.testResults.push({
        test: 'Realtime Service',
        status: 'error',
        message: `Erreur: ${error}`
      });
      return false;
    }
  }

  // Tester l'envoi de commandes
  async testCommandSending(): Promise<boolean> {
    console.log('🧪 Test d\'envoi de commandes...');
    
    try {
      const success = await realtimeService.sendDeviceCommand(
        'test-device-1',
        'test-room-1',
        'turn_on',
        'RTU-TEST',
        'COIL-TEST'
      );
      
      if (success) {
        console.log('✅ Commandes: Envoi réussi');
        this.testResults.push({
          test: 'Command Sending',
          status: 'success',
          message: 'Commande envoyée avec succès'
        });
        return true;
      } else {
        console.log('❌ Commandes: Échec d\'envoi');
        this.testResults.push({
          test: 'Command Sending',
          status: 'failed',
          message: 'Impossible d\'envoyer la commande'
        });
        return false;
      }
    } catch (error) {
      console.error('❌ Commandes: Erreur:', error);
      this.testResults.push({
        test: 'Command Sending',
        status: 'error',
        message: `Erreur: ${error}`
      });
      return false;
    }
  }

  // Exécuter tous les tests
  async runAllTests(): Promise<{
    success: boolean;
    results: any[];
    summary: string;
  }> {
    console.log('🚀 Démarrage des tests de connexion temps réel...');
    this.testResults = [];

    const tests = [
      this.testWebSocketConnection(),
      this.testModbusConnection(),
      this.testRealtimeService(),
      this.testCommandSending()
    ];

    const results = await Promise.all(tests);
    const successCount = results.filter(r => r).length;
    const totalTests = results.length;

    const summary = `Tests terminés: ${successCount}/${totalTests} réussis`;
    console.log(`📊 ${summary}`);

    return {
      success: successCount === totalTests,
      results: this.testResults,
      summary
    };
  }

  // Obtenir les statistiques des services
  getServiceStats() {
    return {
      websocket: websocketService.getStats(),
      modbus: modbusService.getConnectionStats(),
      realtime: realtimeService.getStats()
    };
  }

  // Nettoyer les connexions
  cleanup() {
    console.log('🧹 Nettoyage des connexions de test...');
    websocketService.disconnect();
    modbusService.disconnect();
    realtimeService.cleanup();
    console.log('✅ Nettoyage terminé');
  }
}

// Instance singleton pour les tests
export const realtimeTester = new RealtimeTester();


