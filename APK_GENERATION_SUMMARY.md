# 📱 Génération de l'APK - Application Domotique NYOM

## 🎯 **Résumé de la Configuration**

Votre application de domotique est maintenant configurée pour générer un APK avec :
- **36 interrupteurs** configurés avec données Modbus complètes
- **245 appareils** (lumières, climatisation, volets, etc.)
- **Interface moderne** avec indicateurs de statut colorés
- **Expo SDK 54** - Compatible avec les dernières versions

## 🚀 **Méthodes pour Générer l'APK**

### **Option 1: Scripts Automatiques (Recommandé)**

#### **Script Batch (Windows)**
```bash
# Double-cliquez sur le fichier
generate-apk.bat
```

#### **Script PowerShell (Windows)**
```powershell
# Exécutez dans PowerShell
.\generate-apk.ps1
```

### **Option 2: Commandes Manuelles**

#### **1. Préparation**
```bash
# Installer les dépendances
npm install --legacy-peer-deps

# Vérifier EAS CLI
eas --version
```

#### **2. Build EAS**
```bash
# Build de développement (APK)
eas build --platform android --profile development

# Build de preview (APK)
eas build --platform android --profile preview

# Build de production (APK)
eas build --platform android --profile production
```

### **Option 3: Test avec Expo Go (Rapide)**

```bash
# Lancer l'application
npx expo start

# Scanner le QR code avec Expo Go
# L'application se lance directement
```

## 📋 **Configuration du Projet**

### **app.json**
```json
{
  "expo": {
    "name": "DomotiqueApp",
    "slug": "DomotiqueApp",
    "version": "1.0.0",
    "android": {
      "package": "com.baudoin237.domotiqueapp",
      "versionCode": 1,
      "buildType": "apk"
    }
  }
}
```

### **eas.json**
```json
{
  "build": {
    "development": {
      "android": { "buildType": "apk" }
    },
    "preview": {
      "android": { "buildType": "apk" }
    },
    "production": {
      "android": { "buildType": "apk" }
    }
  }
}
```

## 🔧 **Résolution des Problèmes**

### **Erreur de Dépendances**
```bash
# Nettoyer et réinstaller
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### **Erreur EAS Build**
```bash
# Se connecter à Expo
eas login

# Build avec cache nettoyé
eas build --platform android --profile preview --clear-cache
```

### **Erreur de Connexion**
```bash
# Vérifier la connexion internet
# Vérifier le compte Expo
# Consulter les logs sur https://expo.dev
```

## 📱 **Informations de l'APK**

### **Détails Techniques**
- **Nom**: DomotiqueApp
- **Package**: com.baudoin237.domotiqueapp
- **Version**: 1.0.0
- **Plateforme**: Android
- **Architecture**: ARM64, x86_64
- **Taille**: ~15-25 MB

### **Fonctionnalités Incluses**
- ✅ Interface moderne et responsive
- ✅ 36 pièces configurées (RDC, Étage, Sous-sol)
- ✅ 245 appareils de domotique
- ✅ Indicateurs de statut colorés (OK/ERROR, STAT SA)
- ✅ Configuration Modbus complète
- ✅ Statistiques et graphiques
- ✅ Recherche et filtrage
- ✅ Contrôles individuels et par pièce

## 🎯 **Prochaines Étapes**

### **1. Générer l'APK**
```bash
# Utiliser le script automatique
.\generate-apk.ps1

# Ou manuellement
eas build --platform android --profile preview
```

### **2. Télécharger l'APK**
- Aller sur https://expo.dev
- Se connecter avec votre compte Expo
- Télécharger l'APK depuis la page du build

### **3. Installer l'APK**
- Transférer l'APK sur votre appareil Android
- Activer "Sources inconnues" dans les paramètres
- Installer l'APK

### **4. Tester l'Application**
- Vérifier toutes les fonctionnalités
- Tester les contrôles de domotique
- Vérifier les statistiques

## 📞 **Support et Aide**

### **En cas de problème :**
1. **Vérifiez les logs** sur https://expo.dev
2. **Consultez la documentation** Expo
3. **Testez avec Expo Go** d'abord
4. **Vérifiez la configuration** du projet

### **Ressources utiles :**
- [Documentation Expo](https://docs.expo.dev/)
- [Guide EAS Build](https://docs.expo.dev/build/introduction/)
- [Résolution des problèmes](https://docs.expo.dev/troubleshooting/)

## ✅ **Statut Final**

**L'application de domotique NYOM est prête pour la génération d'APK !**

- ✅ Configuration complète
- ✅ Données intégrées (36 interrupteurs, 245 appareils)
- ✅ Interface moderne
- ✅ Compatible SDK 54
- ✅ Scripts de build créés
- ✅ Documentation complète

**Lancez `.\generate-apk.ps1` pour générer votre APK !** 🏠✨
