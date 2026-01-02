@echo off
echo 🏠 Génération de l'APK - Application Domotique NYOM
echo ================================================

echo.
echo 📋 Vérification des prérequis...
echo.

REM Vérifier si Node.js est installé
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Node.js n'est pas installé. Veuillez installer Node.js d'abord.
    pause
    exit /b 1
)

REM Vérifier si npm est installé
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ npm n'est pas installé. Veuillez installer npm d'abord.
    pause
    exit /b 1
)

echo ✅ Node.js et npm sont installés

echo.
echo 📦 Installation des dépendances...
echo.

REM Installer les dépendances avec legacy peer deps
npm install --legacy-peer-deps
if %errorlevel% neq 0 (
    echo ❌ Erreur lors de l'installation des dépendances
    pause
    exit /b 1
)

echo ✅ Dépendances installées

echo.
echo 🔧 Configuration du projet...
echo.

REM Vérifier si EAS CLI est installé
eas --version >nul 2>&1
if %errorlevel% neq 0 (
    echo 📥 Installation d'EAS CLI...
    npm install -g eas-cli
    if %errorlevel% neq 0 (
        echo ❌ Erreur lors de l'installation d'EAS CLI
        pause
        exit /b 1
    )
)

echo ✅ EAS CLI installé

echo.
echo 🚀 Lancement du build EAS...
echo.

echo 📱 Génération de l'APK en cours...
echo ⏳ Cela peut prendre plusieurs minutes...
echo.

REM Lancer le build EAS
eas build --platform android --profile preview --non-interactive

if %errorlevel% neq 0 (
    echo.
    echo ❌ Erreur lors de la génération de l'APK
    echo.
    echo 🔧 Solutions alternatives :
    echo 1. Vérifiez votre connexion internet
    echo 2. Vérifiez votre compte Expo (eas login)
    echo 3. Consultez les logs sur https://expo.dev
    echo 4. Essayez : eas build --platform android --profile preview --clear-cache
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ APK généré avec succès !
echo.
echo 📱 Votre APK est disponible sur https://expo.dev
echo 🔗 Connectez-vous avec votre compte Expo pour le télécharger
echo.
echo 📋 Informations de l'APK :
echo - Nom: DomotiqueApp
echo - Package: com.baudoin237.domotiqueapp
echo - Version: 1.0.0
echo - Plateforme: Android
echo.
echo 🎉 L'application de domotique est prête !
echo.

pause
