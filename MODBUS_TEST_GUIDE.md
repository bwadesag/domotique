


# 🔌 Guide de Test Modbus - TA MAISON CONNECTÉE

## 📋 **Prérequis**

### **Matériel Requis**
- ✅ Système Modbus (Robuste A 5189 ou équivalent)
- ✅ Câble réseau RJ45
- ✅ Routeur/switch avec accès réseau
- ✅ Ordinateur pour configurer l'IP

### **Logiciels Requis**
- ✅ Application Expo Go sur téléphone
- ✅ Terminal/Command Prompt
- ✅ Éditeur de code (VS Code, etc.)

---

## 🔧 **Configuration Réseau**

### **1. Configurer l'IP de votre Système Modbus**

#### **Option A : Interface Web du Système**
1. Connectez-vous à l'interface web de votre système Modbus
2. Allez dans **Configuration Réseau**
3. Définissez une **IP statique** (ex: `192.168.1.100`)
4. **Port** : `502` (standard Modbus)
5. **Masque** : `255.255.255.0`
6. **Passerelle** : IP de votre routeur

#### **Option B : Configuration via Logiciel**
1. Utilisez le logiciel de configuration fourni
2. Connectez-vous en série ou USB
3. Configurez les paramètres réseau
4. Sauvegardez la configuration

### **2. Vérifier la Connectivité**

#### **Test Ping**
```bash
# Dans le terminal
ping 192.168.1.100
```

#### **Test Port Modbus**
```bash
# Vérifier que le port 502 est ouvert
telnet 192.168.1.100 502
```

---

## 📱 **Configuration de l'Application**

### **1. Modifier l'Adresse IP via l'Interface**

**Option A : Via l'Application (Recommandée)**
1. Allez dans l'onglet **Paramètres**
2. Appuyez sur **Configuration Modbus**
3. Modifiez l'adresse IP, le port et le timeout
4. Appuyez sur **Tester** pour vérifier la connexion
5. Appuyez sur **Sauvegarder** pour appliquer les changements

**Option B : Via le Code (Avancé)**
Dans le fichier `src/hooks/useModbusConfig.ts` :

```typescript
const defaultConfig: ModbusConfig = {
  host: '192.168.1.100', // REMPLACEZ PAR VOTRE IP
  port: 502,
  timeout: 5000,
  retries: 3
};
```

### **2. Vérifier les Adresses Modbus**

Dans `src/data/nyomBuildingData.ts`, vérifiez que les adresses correspondent à votre système :

```typescript
modbus: {
  rtuAddress: 'RTU-1.O.1.11', // Adresse RTU de votre système
  coilAddress: 'DE-5',        // Adresse de bobine
  relayNumber: 'RLY-2-3',     // Numéro de relais
  ictType: 'VV5(1)',          // Type d'interface
  raccordement: '',           // Raccordement
  status: 'OK'
}
```

---

## 🧪 **Tests de Fonctionnement**

### **1. Test de Connexion**

#### **Démarrage de l'Application**
1. Lancez l'application : `npx expo start`
2. Scannez le QR code avec Expo Go
3. Observez l'indicateur **Modbus** dans le header :
   - 🟢 **ON** = Connecté
   - 🔴 **OFF** = Non connecté

#### **Logs de Connexion**
Dans le terminal, vous devriez voir :
```
📂 Configuration Modbus chargée: { host: '192.168.1.100', port: 502, ... }
🔌 Connexion Modbus à 192.168.1.100:502
✅ Connexion Modbus établie
```

#### **Indicateur Visuel**
- **Header** : Indicateur Modbus ON/OFF
- **Paramètres** : Statut de connexion en temps réel
- **Modal Config** : Test et sauvegarde en direct

### **2. Test des Commandes**

#### **Test d'Allumage/Extinction**
1. Allez dans l'onglet **Pièces**
2. Appuyez sur un appareil (ex: LUSTRE)
3. Vérifiez dans les logs :
```
📤 Commande Modbus: LUSTRE -> ON
✅ Commande exécutée avec succès
```

#### **Test de Lecture d'État**
1. L'application lit automatiquement l'état
2. Vérifiez les logs :
```
📖 Lecture état: salon-lustre sur RTU-1.O.1.11 - DE-5
```

### **3. Test des Scénarios**

#### **Mode Matin**
1. Allez dans l'onglet **Scénarios**
2. Appuyez sur **Mode Matin**
3. Vérifiez que les appareils s'allument dans l'ordre

#### **Mode Absence**
1. Appuyez sur **Mode Absence**
2. Vérifiez que tous les appareils s'éteignent

---

## 🐛 **Résolution de Problèmes**

### **Problème : Pas de Connexion Modbus**

#### **Vérifications Réseau**
```bash
# 1. Test ping
ping 192.168.1.100

# 2. Test port
telnet 192.168.1.100 502

# 3. Vérifier le firewall
netsh advfirewall firewall show rule name=all | findstr "502"
```

#### **Solutions**
- ✅ Vérifiez l'IP du système Modbus
- ✅ Vérifiez que le port 502 est ouvert
- ✅ Désactivez temporairement le firewall
- ✅ Vérifiez le câble réseau

### **Problème : Erreurs de Commande**

#### **Vérifications Modbus**
1. **Adresses RTU** : Vérifiez dans la documentation
2. **Adresses de bobines** : Correspondent-elles ?
3. **Types d'interface** : ICT correct ?

#### **Solutions**
- ✅ Vérifiez les adresses dans `nyomBuildingData.ts`
- ✅ Testez avec un logiciel Modbus (ex: QModMaster)
- ✅ Vérifiez la configuration du système

### **Problème : Délais de Réponse**

#### **Optimisations**
```typescript
// Réduire le timeout si nécessaire
export const defaultModbusConfig: ModbusConfig = {
  host: '192.168.1.100',
  port: 502,
  timeout: 3000,  // Réduit de 5000 à 3000ms
  retries: 2      // Réduit de 3 à 2
};
```

---

## 📊 **Monitoring et Logs**

### **Logs de l'Application**
Dans le terminal Expo, vous verrez :
```
🔌 Connexion Modbus à 192.168.1.100:502
✅ Connexion Modbus établie
📤 Commande Modbus: salon-lustre -> ON
✅ Commande exécutée avec succès
📖 Lecture état: salon-lustre
```

### **Statistiques de Connexion**
L'application affiche :
- **Statut Modbus** : ON/OFF dans le header
- **Temps de réponse** : Dans les logs
- **Erreurs** : Messages d'erreur détaillés

---

## 🔧 **Configuration Avancée**

### **1. Optimisation des Performances**

#### **Réduction des Timeouts**
```typescript
timeout: 2000,  // 2 secondes pour réseau local
retries: 2,     // 2 tentatives maximum
```

#### **Lecture en Lot**
```typescript
// Lire plusieurs appareils en une fois
await modbusService.readMultipleDevices([
  { id: 'salon-lustre', rtuAddress: 'RTU-1.O.1.11', coilAddress: 'DE-5' },
  { id: 'salon-spots', rtuAddress: 'RTU-1.O.1.11', coilAddress: 'DE-3' }
]);
```

### **2. Sécurité Réseau**

#### **VLAN Dédié**
- Créez un VLAN séparé pour la domotique
- IP range : `192.168.10.x`
- Isolation du réseau principal

#### **Firewall**
```bash
# Autoriser uniquement le port Modbus
netsh advfirewall firewall add rule name="Modbus" dir=in action=allow protocol=TCP localport=502
```

---

## ✅ **Checklist de Test**

### **Avant de Commencer**
- [ ] Système Modbus configuré et allumé
- [ ] IP configurée et accessible
- [ ] Port 502 ouvert
- [ ] Câble réseau connecté

### **Tests de Base**
- [ ] Connexion Modbus établie
- [ ] Indicateur ON dans le header
- [ ] Lecture d'état des appareils
- [ ] Commande ON/OFF fonctionne

### **Tests Avancés**
- [ ] Scénarios d'automatisation
- [ ] Gestion des erreurs
- [ ] Reconnexion automatique
- [ ] Performance et délais

---

## 📞 **Support**

### **En Cas de Problème**
1. **Vérifiez les logs** dans le terminal
2. **Testez la connectivité** réseau
3. **Vérifiez la configuration** Modbus
4. **Consultez la documentation** du système

### **Outils Utiles**
- **QModMaster** : Client Modbus pour tests
- **Wireshark** : Analyse du trafic réseau
- **Putty** : Test de connectivité série

---

**🔌 Testez votre système Modbus et profitez du contrôle intelligent de votre maison ! 🏠✨**

*Guide créé le : 25 Août 2025*  
*Version : 1.0*  
*Compatible : Systèmes Modbus RTU/TCP*
