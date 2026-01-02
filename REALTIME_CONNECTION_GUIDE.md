# 🌐 Guide de Connexion Temps Réel - WebSocket + Modbus

## 🎯 **Vue d'ensemble**

Votre application dispose maintenant d'un système de connexion temps réel hybride qui combine **WebSocket** et **Modbus** pour une communication optimale avec votre système domotique.

---

## 🔧 **Architecture Implémentée**

### **1. Service WebSocket** (`websocketService.ts`)
- **Communication instantanée** (< 100ms)
- **Reconnexion automatique** en cas de déconnexion
- **Heartbeat** pour maintenir la connexion
- **File d'attente** pour les messages en cas de déconnexion

### **2. Service Hybride** (`realtimeService.ts`)
- **Priorité WebSocket** : Utilise WebSocket en premier
- **Fallback Modbus** : Bascule vers Modbus si WebSocket échoue
- **Polling intelligent** : 2 secondes en mode Modbus
- **Gestion automatique** des changements de mode

### **3. Hook Personnalisé** (`useRealtimeConnection.ts`)
- **Interface simple** pour les composants React
- **Gestion d'état** automatique
- **Callbacks** pour les événements
- **Statistiques** en temps réel

---

## 🚀 **Comment Utiliser**

### **1. Accès au Test Temps Réel**

1. Ouvrez l'application
2. Allez dans l'onglet **"Paramètres"**
3. Appuyez sur **"Test Temps Réel"**
4. Le panneau de test s'ouvre

### **2. Interface de Test**

#### **Statut de Connexion**
- 🌐 **WebSocket** : Mode temps réel instantané
- 📡 **Modbus** : Mode polling (2 secondes)
- ❌ **Hors ligne** : Aucune connexion

#### **Actions Disponibles**
- **🧪 Tester la Connexion** : Teste la connectivité
- **🔄 Reconnecter** : Force une reconnexion
- **📤 Envoyer Commande Test** : Teste l'envoi de commandes

#### **Statistiques Détaillées**
- **Modbus** : État, file d'attente, traitement
- **WebSocket** : État, tentatives de reconnexion
- **Hybride** : Mode actif, mises à jour

---

## ⚙️ **Configuration**

### **1. Configuration WebSocket**

```typescript
// Dans src/services/websocketService.ts
const config = {
  url: 'ws://192.168.1.200:8080/ws', // URL de votre serveur
  reconnectInterval: 5000,            // Intervalle de reconnexion
  maxReconnectAttempts: 10,           // Nombre max de tentatives
  heartbeatInterval: 30000            // Intervalle de heartbeat
};
```

### **2. Configuration Modbus**

```typescript
// Dans src/services/realtimeService.ts
const config = {
  modbus: {
    host: '192.168.1.200',  // IP de votre système Modbus
    port: 502,               // Port Modbus standard
    timeout: 5000,           // Timeout en ms
    retries: 3               // Nombre de tentatives
  },
  pollingInterval: 2000      // Intervalle de polling en ms
};
```

---

## 🔌 **Serveur WebSocket Requis**

### **Option 1 : Serveur Simple (Node.js)**

```javascript
// server.js
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Client connecté');
  
  // Envoyer un heartbeat toutes les 30 secondes
  setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify({
        type: 'heartbeat',
        data: { timestamp: new Date().toISOString() }
      }));
    }
  }, 30000);
  
  // Gérer les messages reçus
  ws.on('message', (data) => {
    const message = JSON.parse(data);
    console.log('Message reçu:', message);
    
    // Traiter les commandes d'appareils
    if (message.type === 'device_command') {
      // Ici, vous communiquez avec votre système Modbus
      // et renvoyez les changements d'état
    }
  });
});
```

### **Option 2 : Serveur avec Modbus**

```javascript
// server-with-modbus.js
const WebSocket = require('ws');
const ModbusRTU = require('modbus-serial');

const wss = new WebSocket.Server({ port: 8080 });
const client = new ModbusRTU();

// Connexion Modbus
client.connectTCP('192.168.1.200', { port: 502 });

wss.on('connection', (ws) => {
  console.log('Client WebSocket connecté');
  
  // Polling des appareils Modbus
  setInterval(async () => {
    try {
      // Lire l'état des appareils
      const data = await client.readCoils(1, 0, 10);
      
      // Envoyer les changements d'état
      ws.send(JSON.stringify({
        type: 'device_state_change',
        data: {
          deviceId: 'device-1',
          roomId: 'room-1',
          oldState: false,
          newState: data.data[0],
          timestamp: new Date().toISOString(),
          source: 'manual'
        }
      }));
    } catch (error) {
      console.error('Erreur Modbus:', error);
    }
  }, 1000);
});
```

---

## 📱 **Utilisation dans les Composants**

### **1. Hook de Base**

```typescript
import { useRealtimeConnection } from '../hooks/useRealtimeConnection';

const MyComponent = ({ building, setBuilding }) => {
  const {
    isConnected,
    activeMode,
    sendDeviceCommand,
    testConnection
  } = useRealtimeConnection({ building, setBuilding });

  const handleToggleDevice = async (deviceId, roomId) => {
    await sendDeviceCommand(deviceId, roomId, 'toggle', 'RTU-1', 'COIL-1');
  };

  return (
    <View>
      <Text>Mode: {activeMode}</Text>
      <Text>Connecté: {isConnected ? 'Oui' : 'Non'}</Text>
    </View>
  );
};
```

### **2. Gestion des Événements**

```typescript
const {
  onStateChange,
  onConnectionChange,
  onError
} = useRealtimeConnection({ building, setBuilding });

// Écouter les changements d'état
useEffect(() => {
  const handleStateChange = (change) => {
    console.log('Appareil changé:', change.deviceId);
  };
  
  onStateChange(handleStateChange);
}, []);
```

---

## 🐛 **Dépannage**

### **Problèmes Courants**

#### **1. WebSocket ne se connecte pas**
- Vérifiez que le serveur WebSocket est démarré
- Vérifiez l'URL dans la configuration
- Vérifiez les paramètres de pare-feu

#### **2. Modbus ne répond pas**
- Vérifiez l'IP et le port du système Modbus
- Vérifiez la connectivité réseau
- Vérifiez que le système Modbus est allumé

#### **3. Pas de mises à jour temps réel**
- Vérifiez que le serveur WebSocket envoie des données
- Vérifiez les logs de l'application
- Testez avec le panneau de test intégré

### **Logs de Débogage**

```typescript
// Activer les logs détaillés
console.log('Statut WebSocket:', websocketService.getStats());
console.log('Statut Modbus:', modbusService.getConnectionStats());
console.log('Statut Hybride:', realtimeService.getStats());
```

---

## 🎯 **Prochaines Étapes**

### **1. Serveur Backend**
- Implémenter un serveur WebSocket
- Intégrer avec votre système Modbus
- Ajouter l'authentification

### **2. Fonctionnalités Avancées**
- Notifications push
- Historique des commandes
- Monitoring des performances

### **3. Sécurité**
- Chiffrement des communications
- Authentification des clients
- Validation des commandes

---

## 📞 **Support**

Si vous rencontrez des problèmes :

1. **Vérifiez les logs** dans la console
2. **Utilisez le panneau de test** intégré
3. **Testez la connectivité** réseau
4. **Vérifiez la configuration** des services

---

## 🎉 **Félicitations !**

Votre application dispose maintenant d'un système de connexion temps réel professionnel ! 

- ✅ **WebSocket** pour la communication instantanée
- ✅ **Modbus** comme fallback fiable
- ✅ **Reconnexion automatique**
- ✅ **Interface de test intégrée**
- ✅ **Gestion d'erreurs robuste**

**Votre maison connectée est maintenant vraiment connectée ! 🏠✨**


