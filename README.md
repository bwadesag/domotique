# 🏠 TA MAISON CONNECTÉE - Application de Domotique

## 🌟 **Description**

Application mobile React Native pour contrôler l'éclairage et l'automatisation de votre maison connectée. Interface moderne avec vidéo splash screen, système de thèmes, et gestion intelligente des pièces et appareils.

---

## ✨ **Ce que fait l'application**

### **Interface et Design**
- **Splash Screen Vidéo** : Animation MP4 au démarrage
- **Système de Thèmes** : 6 thèmes colorés + mode sombre
- **Design Responsive** : S'adapte à tous les écrans
- **Navigation par onglets** : Accueil, Pièces, Scénarios, Paramètres

### **Gestion des Pièces et Appareils**
- **Vue d'ensemble** : Toutes vos pièces avec statistiques
- **Recherche** : Trouvez rapidement vos pièces et appareils
- **Filtrage** : Par type d'appareil (éclairage, climatisation, etc.)
- **Contrôle individuel** : Allumer/éteindre chaque appareil
- **Contrôle par pièce** : Gérer tous les appareils d'une pièce

### **Scénarios d'Automatisation**
- **Mode Matin** : Réveil progressif
- **Mode Absence** : Économie d'énergie
- **Mode Soirée** : Ambiance détente
- **Mode Nuit** : Sommeil et économie
- **Mode Fête** : Ambiance festive
- **Mode Travail** : Productivité

### **Statistiques et Monitoring**
- **Nombre total de pièces** et appareils
- **Appareils actifs** en temps réel
- **Répartition par niveau** (étages)
- **Température ambiante** simulée

---

## 🏗️ **Comment ça fonctionne**

### **Structure des Données**
```
Bâtiment
├── Appartement
│   ├── Pièces (Salon, Chambre, Cuisine, etc.)
│   │   ├── Appareils (Lampes, Climatisation, etc.)
│   │   │   ├── État (allumé/éteint)
│   │   │   └── Type (LED, halogène, etc.)
│   │   ├── Surface et niveau
│   │   └── Nombre d'appareils
│   └── Informations générales
```

### **Composants Principaux**
- **App.tsx** : Application principale avec navigation
- **ModernHeader.tsx** : En-tête avec statistiques
- **HomeView.tsx** : Page d'accueil avec métriques
- **RoomsView.tsx** : Liste des pièces avec recherche
- **AutomationScenarios.tsx** : Scénarios d'automatisation
- **SettingsView.tsx** : Paramètres et thèmes
- **SplashScreen.tsx** : Écran de démarrage vidéo
- **ThemeContext.tsx** : Gestion des thèmes

### **Technologies Utilisées**
- **React Native** : Application mobile
- **Expo** : Outils de développement
- **TypeScript** : Code typé et sécurisé
- **AsyncStorage** : Sauvegarde des préférences
- **expo-av** : Lecture vidéo pour le splash screen

---

## 🚀 **Installation et Utilisation**

### **Prérequis**
- Node.js 18+
- Expo CLI
- Expo Go sur votre téléphone

### **Installation**
```bash
# Installer les dépendances
npm install

# Démarrer l'application
npx expo start
```

### **Utilisation**
1. Scannez le QR code avec Expo Go
2. L'application se charge avec le splash screen vidéo
3. Naviguez entre les onglets pour utiliser les fonctionnalités
4. Personnalisez les thèmes dans les paramètres

---

## 🎨 **Personnalisation**

### **Thèmes Disponibles**
- **Classic** : Traditionnel et élégant
- **Ocean** : Marine et apaisant
- **Forest** : Nature et verdure
- **Sunset** : Couleurs chaudes
- **Midnight** : Élégance nocturne
- **Coral** : Dynamisme et énergie

### **Mode Sombre**
- Activation automatique selon l'heure
- Protection des yeux
- Économie de batterie
- Préférence personnalisable

---

## 🔌 **Communication avec les Systèmes**

### **Protocole Modbus**
L'application est conçue pour communiquer avec des systèmes domotiques via Modbus TCP :
- Communication réseau fiable
- Reconnexion automatique en cas d'erreur
- Indicateur de statut de connexion
- Logs détaillés des communications

### **Données de Démonstration**
L'application utilise actuellement des données simulées pour démontrer les fonctionnalités :
- 1 appartement avec 4 pièces
- 11 appareils au total
- Différents types d'éclairage par pièce

---

## 📱 **Interface Utilisateur**

### **Navigation**
- **Onglet Accueil** : Vue d'ensemble et statistiques
- **Onglet Pièces** : Gestion des pièces et appareils
- **Onglet Scénarios** : Automatisations prédéfinies
- **Onglet Paramètres** : Thèmes et personnalisation

### **Interactions**
- **Tap** sur les appareils pour les allumer/éteindre
- **Swipe** pour naviguer entre les onglets
- **Recherche** en tapant dans la barre de recherche
- **Filtres** en appuyant sur les puces de type

---

## 🧪 **Tests et Vérification**

### **Test des Fonctionnalités**
1. **Contrôle des appareils** : Vérifiez que l'état change
2. **Recherche** : Testez la recherche de pièces
3. **Filtres** : Vérifiez le filtrage par type
4. **Scénarios** : Testez les modes d'automatisation
5. **Thèmes** : Changez de thème et vérifiez l'application

### **Vérification de l'Interface**
- **Responsive** : Testez sur différentes tailles d'écran
- **Thèmes** : Vérifiez que les couleurs s'appliquent
- **Mode sombre** : Testez l'activation automatique
- **Splash screen** : Vérifiez le chargement de la vidéo

---

## 🐛 **Résolution de Problèmes**

### **Problèmes Courants**
- **Splash screen ne se charge pas** : Vérifiez le fichier vidéo MP4
- **Thèmes ne s'appliquent pas** : Redémarrez l'application
- **Recherche lente** : Vérifiez la taille des données
- **Erreurs de compilation** : Redémarrez `npx expo start`

### **Debug**
- **Console de développement** : Appuyez sur `j` dans le terminal
- **Logs** : Vérifiez les messages dans le terminal
- **Redémarrage** : Fermez et rouvrez l'application

---

## 📚 **Documentation Technique**

### **Fichiers Importants**
- **FEATURES_ROADMAP.md** : Plan des fonctionnalités futures
- **QUICK_START.md** : Guide de démarrage rapide
- **package.json** : Dépendances du projet

### **Liens Utiles**
- [Documentation Expo](https://docs.expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

## 🤝 **Développement**

### **Standards de Code**
- **TypeScript strict** : Typage complet
- **ESLint + Prettier** : Formatage automatique
- **Tests** : Vérification des fonctionnalités
- **Documentation** : Code commenté et lisible

### **Architecture**
- **Composants réutilisables** : Structure modulaire
- **Gestion d'état** : Context API pour les thèmes
- **Navigation** : Tab Navigator d'Expo
- **Styles** : StyleSheet avec thèmes dynamiques

---

**🏠 TA MAISON CONNECTÉE** - Contrôlez votre maison intelligente depuis votre téléphone ! ✨

*Dernière mise à jour : 25 Août 2025*  
*Version : 2.0*  
*Statut : Production*
