# Script PowerShell pour generer l'APK - Application Domotique NYOM
Write-Host "Generer l'APK - Application Domotique NYOM" -ForegroundColor Cyan
Write-Host "================================================" -ForegroundColor Cyan

Write-Host ""
Write-Host "Verification des prerequis..." -ForegroundColor Yellow
Write-Host ""

# Verifier Node.js
try {
    $nodeVersion = node --version
    Write-Host "Node.js installe: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js n'est pas installe. Veuillez installer Node.js d'abord." -ForegroundColor Red
    Read-Host "Appuyez sur Entree pour quitter"
    exit 1
}

# Verifier npm
try {
    $npmVersion = npm --version
    Write-Host "npm installe: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "npm n'est pas installe. Veuillez installer npm d'abord." -ForegroundColor Red
    Read-Host "Appuyez sur Entree pour quitter"
    exit 1
}

Write-Host ""
Write-Host "Installation des dependances..." -ForegroundColor Yellow
Write-Host ""

# Installer les dependances
Write-Host "Installation des dependances avec --legacy-peer-deps..." -ForegroundColor Blue
$installResult = npm install --legacy-peer-deps 2>&1
if ($LASTEXITCODE -ne 0) {
    Write-Host "Erreur lors de l'installation des dependances" -ForegroundColor Red
    Write-Host $installResult -ForegroundColor Red
    Read-Host "Appuyez sur Entree pour quitter"
    exit 1
}
Write-Host "Dependances installees" -ForegroundColor Green

Write-Host ""
Write-Host "Configuration du projet..." -ForegroundColor Yellow
Write-Host ""

# Verifier EAS CLI
try {
    $easVersion = eas --version
    Write-Host "EAS CLI installe: $easVersion" -ForegroundColor Green
} catch {
    Write-Host "Installation d'EAS CLI..." -ForegroundColor Blue
    $easInstall = npm install -g eas-cli 2>&1
    if ($LASTEXITCODE -ne 0) {
        Write-Host "Erreur lors de l'installation d'EAS CLI" -ForegroundColor Red
        Write-Host $easInstall -ForegroundColor Red
        Read-Host "Appuyez sur Entree pour quitter"
        exit 1
    }
    Write-Host "EAS CLI installe" -ForegroundColor Green
}

Write-Host ""
Write-Host "Lancement du build EAS..." -ForegroundColor Yellow
Write-Host ""

Write-Host "Generation de l'APK en cours..." -ForegroundColor Blue
Write-Host "Cela peut prendre plusieurs minutes..." -ForegroundColor Blue
Write-Host ""

# Lancer le build EAS
Write-Host "Lancement de: eas build --platform android --profile preview" -ForegroundColor Blue
$buildResult = eas build --platform android --profile preview --non-interactive 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "Erreur lors de la generation de l'APK" -ForegroundColor Red
    Write-Host ""
    Write-Host "Solutions alternatives :" -ForegroundColor Yellow
    Write-Host "1. Verifiez votre connexion internet" -ForegroundColor White
    Write-Host "2. Verifiez votre compte Expo (eas login)" -ForegroundColor White
    Write-Host "3. Consultez les logs sur https://expo.dev" -ForegroundColor White
    Write-Host "4. Essayez : eas build --platform android --profile preview --clear-cache" -ForegroundColor White
    Write-Host ""
    Write-Host "Logs d'erreur :" -ForegroundColor Red
    Write-Host $buildResult -ForegroundColor Red
    Read-Host "Appuyez sur Entree pour quitter"
    exit 1
}

Write-Host ""
Write-Host "APK genere avec succes !" -ForegroundColor Green
Write-Host ""
Write-Host "Votre APK est disponible sur https://expo.dev" -ForegroundColor Cyan
Write-Host "Connectez-vous avec votre compte Expo pour le telecharger" -ForegroundColor Cyan
Write-Host ""
Write-Host "Informations de l'APK :" -ForegroundColor Yellow
Write-Host "- Nom: DomotiqueApp" -ForegroundColor White
Write-Host "- Package: com.baudoin237.domotiqueapp" -ForegroundColor White
Write-Host "- Version: 1.0.0" -ForegroundColor White
Write-Host "- Plateforme: Android" -ForegroundColor White
Write-Host ""
Write-Host "L'application de domotique est prete !" -ForegroundColor Green
Write-Host ""

Read-Host "Appuyez sur Entree pour quitter"