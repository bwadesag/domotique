# 🧪 Guide de Test - Application Domotique NYOM

## ✅ Tests Effectués

### 1. **Compilation TypeScript**
- ✅ Aucune erreur de linting
- ✅ Types mis à jour avec succès
- ✅ Configuration tsconfig.json corrigée

### 2. **Structure des Données**
- ✅ 36 interrupteurs configurés
- ✅ 245 appareils au total
- ✅ 3 niveaux (RDC, Étage, Sous-sol)
- ✅ Toutes les propriétés Modbus intégrées

### 3. **Composants React**
- ✅ RoomCard avec indicateurs de statut
- ✅ ConfigurationDetails modal
- ✅ ConfigurationStats avec graphiques
- ✅ Intégration dans App.tsx

## 🚀 Comment Tester l'Application

### **Option 1: Web (Recommandé pour test rapide)**
```bash
npx expo start --web
```
- Ouvrez http://localhost:8081 dans votre navigateur
- Testez l'interface web

### **Option 2: Android**
```bash
npx expo start --android
```
- Nécessite un émulateur Android ou un appareil physique
- Installez l'app Expo Go

### **Option 3: iOS**
```bash
npx expo start --ios
```
- Nécessite un Mac et Xcode
- Ou utilisez Expo Go sur iPhone

## 🔍 Points de Test à Vérifier

### **1. Interface Principale**
- [ ] L'écran d'accueil s'affiche correctement
- [ ] Les statistiques générales sont visibles
- [ ] Le sélecteur de niveau fonctionne (RDC/Étage/Sous-sol)

### **2. Vue des Pièces**
- [ ] Les 36 pièces sont listées correctement
- [ ] Chaque pièce affiche le bon nombre d'appareils
- [ ] Les indicateurs de statut colorés sont visibles

### **3. Détails des Appareils**
- [ ] Appui long sur un appareil ouvre la modal de détails
- [ ] Les informations Modbus sont affichées (RTU, DI, RLY, etc.)
- [ ] Les statuts OK/ERROR et STAT SA sont colorés

### **4. Fonctionnalités Interactives**
- [ ] Allumer/éteindre un appareil individuel
- [ ] Allumer/éteindre tous les appareils d'une pièce
- [ ] Recherche et filtrage par type d'appareil

### **5. Statistiques**
- [ ] Onglet Statistiques accessible
- [ ] Graphiques par type d'appareil
- [ ] Répartition par couleur STAT SA
- [ ] Statistiques par niveau

## 🎨 Indicateurs Visuels à Vérifier

### **Couleurs STAT SA**
- 🔵 **Bleu** : Appareils avec STAT SA bleu
- 🟢 **Teal** : Appareils avec STAT SA teal  
- 🟢 **Vert** : Appareils avec STAT SA vert
- 🔴 **Rouge** : Appareils avec STAT SA rouge
- 🟠 **Orange** : Appareils avec STAT SA orange

### **Statuts OK/ERROR**
- ✅ **Vert** : Statut OK
- ❌ **Rouge** : Statut ERROR
- ⚠️ **Orange** : Statut UNKNOWN

## 📱 Navigation à Tester

1. **Accueil** → Vue d'ensemble et actions rapides
2. **Pièces** → Liste des pièces avec filtres
3. **Scénarios** → Automatisation
4. **Statistiques** → Graphiques et analyses
5. **Paramètres** → Configuration

## 🐛 Problèmes Potentiels

### **Si l'application ne démarre pas :**
```bash
# Nettoyer le cache
npx expo start --clear

# Réinstaller les dépendances
npm install
```

### **Si les données ne s'affichent pas :**
- Vérifiez la console pour les erreurs
- Assurez-vous que les imports sont corrects
- Vérifiez que les types TypeScript sont bien définis

### **Si les couleurs ne s'affichent pas :**
- Vérifiez que les propriétés `statSAColor` sont définies
- Assurez-vous que les styles sont appliqués correctement

## 📊 Données de Test

L'application contient maintenant :
- **17 pièces RDC** (Salon, Cuisine, Chambres, etc.)
- **16 pièces Étage** (Chambres, Salle de jeux, etc.)
- **3 pièces Sous-sol** (Cinéma, Cave à vin, etc.)
- **245 appareils** avec configurations Modbus complètes

## ✅ Résultat Attendu

L'application doit afficher une interface moderne avec :
- Toutes les pièces de votre bâtiment
- Indicateurs de statut colorés sur chaque appareil
- Détails complets de configuration Modbus
- Statistiques visuelles et graphiques
- Navigation fluide entre les sections

---

**🎉 L'application est prête pour les tests !**

Lancez `npx expo start --web` pour commencer les tests.
