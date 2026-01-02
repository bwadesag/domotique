# 📱 Guide pour Générer l'APK - Application Domotique NYOM

## 🚀 Méthodes pour Générer l'APK

### **Méthode 1: EAS Build (Recommandée)**

#### 1. **Configuration EAS**
```bash
# Installer EAS CLI (déjà fait)
npm install -g eas-cli

# Se connecter à Expo
eas login

# Configurer le projet (déjà fait)
eas build:configure
```

#### 2. **Générer l'APK**
```bash
# Build de développement (APK installable)
eas build --platform android --profile development

# Build de production (APK pour distribution)
eas build --platform android --profile production
```

#### 3. **Télécharger l'APK**
- Le build sera disponible sur https://expo.dev
- Connectez-vous avec votre compte Expo
- Téléchargez l'APK depuis la page du build

### **Méthode 2: Build Local avec Expo CLI**

#### 1. **Prérequis**
```bash
# Installer Android Studio
# Configurer ANDROID_HOME
# Installer Java JDK 11 ou 17
```

#### 2. **Configuration**
```bash
# Installer les dépendances
npm install --legacy-peer-deps

# Préparer le projet
npx expo prebuild --platform android
```

#### 3. **Build local**
```bash
# Générer l'APK
cd android
./gradlew assembleRelease

# L'APK sera dans: android/app/build/outputs/apk/release/
```

### **Méthode 3: Expo Go (Test rapide)**

#### 1. **Lancer l'application**
```bash
npx expo start
```

#### 2. **Scanner le QR code**
- Installer Expo Go sur votre téléphone
- Scanner le QR code affiché
- L'application se lance directement

## 🔧 Configuration du Projet

### **app.json - Configuration Android**
```json
{
  "expo": {
    "name": "DomotiqueApp",
    "slug": "DomotiqueApp",
    "version": "1.0.0",
    "android": {
      "package": "com.baudoin237.domotiqueapp",
      "versionCode": 1,
      "adaptiveIcon": {
        "foregroundImage": "./assets/adaptive-icon.png",
        "backgroundColor": "#ffffff"
      }
    }
  }
}
```

### **eas.json - Configuration EAS Build**
```json
{
  "cli": {
    "version": ">= 3.0.0"
  },
  "build": {
    "development": {
      "developmentClient": true,
      "distribution": "internal"
    },
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    },
    "production": {
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

## 📋 Checklist de Build

### **Avant le Build**
- [ ] Toutes les dépendances installées
- [ ] Configuration app.json correcte
- [ ] Icônes et splash screen présents
- [ ] Version code incrémenté
- [ ] Tests de l'application effectués

### **Pendant le Build**
- [ ] Vérifier les logs de build
- [ ] Résoudre les erreurs de dépendances
- [ ] Attendre la fin du processus

### **Après le Build**
- [ ] Télécharger l'APK
- [ ] Tester l'installation
- [ ] Vérifier les fonctionnalités
- [ ] Signer l'APK si nécessaire

## 🐛 Résolution des Problèmes

### **Erreur de Dépendances**
```bash
# Nettoyer le cache
npm cache clean --force

# Réinstaller avec legacy peer deps
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### **Erreur de Build EAS**
```bash
# Vérifier la configuration
eas build:configure

# Build avec logs détaillés
eas build --platform android --profile preview --verbose
```

### **Erreur de Build Local**
```bash
# Nettoyer le projet Android
cd android
./gradlew clean

# Rebuild
./gradlew assembleRelease
```

## 📱 Informations de l'APK

### **Détails de l'Application**
- **Nom**: DomotiqueApp
- **Package**: com.baudoin237.domotiqueapp
- **Version**: 1.0.0
- **Plateforme**: Android
- **Architecture**: ARM64, x86_64

### **Fonctionnalités Incluses**
- ✅ 36 interrupteurs configurés
- ✅ 245 appareils de domotique
- ✅ Interface moderne et responsive
- ✅ Statistiques et graphiques
- ✅ Configuration Modbus complète
- ✅ Support multi-niveaux (RDC/Étage/Sous-sol)

## 🎯 Prochaines Étapes

1. **Générer l'APK** avec EAS Build
2. **Tester l'installation** sur un appareil Android
3. **Vérifier les fonctionnalités** de l'application
4. **Distribuer l'APK** aux utilisateurs finaux

## 📞 Support

Si vous rencontrez des problèmes :
1. Vérifiez les logs de build
2. Consultez la documentation Expo
3. Vérifiez la configuration du projet
4. Testez avec Expo Go d'abord

---

**L'application est prête pour la génération d'APK !** 🏠✨
