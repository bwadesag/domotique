import React, { useState, useEffect, useMemo } from 'react';
import {
  StyleSheet,
  SafeAreaView,
  StatusBar,
  ScrollView,
  Alert,
  View,
  Text,
  TouchableOpacity,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { ModernHeader } from './src/components/ModernHeader';
import { GlobalControls } from './src/components/GlobalControls';
import { RoomCard } from './src/components/RoomCard';
import { SearchAndFilter } from './src/components/SearchAndFilter';
import { AdvancedStats } from './src/components/AdvancedStats';
import { AutomationScenarios } from './src/components/AutomationScenarios';
import { BottomNavigation } from './src/components/BottomNavigation';
import { AnimatedTabView } from './src/components/AnimatedTabView';
import { RoomsView } from './src/components/RoomsView';
import { HomeView } from './src/components/HomeView';
import { SettingsView } from './src/components/SettingsView';
import { SplashScreen } from './src/components/SplashScreen';

import { nyomCompleteData, calculateCompleteBuildingStats } from './src/data/nyomCompleteData';
import { nyomCompleteConfigurationData, calculateCompleteConfigurationStats } from './src/data/nyomCompleteConfigurationData';
import { modbusService } from './src/services/modbusService';
import { useModbusConfig } from './src/hooks/useModbusConfig';
import { useDeviceStateDetection } from './src/hooks/useDeviceStateDetection';

import { Building, Room, LightDevice, ModbusCommand } from './src/types/realDomotique';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

function AppContent() {
  const [showSplash, setShowSplash] = useState(true);
  const [building, setBuilding] = useState<Building>(nyomCompleteConfigurationData);
  const [selectedLevel, setSelectedLevel] = useState<'RDC' | 'ETAGE' | 'SOUS_SOL'>('RDC');
  const { isConnected: isModbusConnected } = useModbusConfig();
  
  // Hook pour la détection automatique des changements d'état
  const deviceStateDetection = useDeviceStateDetection({
    building,
    setBuilding,
    isModbusConnected
  });
  
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState({
    type: null as string | null,
    level: null as string | null,
  });
  const [showAdvancedStats, setShowAdvancedStats] = useState(false);
  const [activeTab, setActiveTab] = useState('home');
  const [animationDirection, setAnimationDirection] = useState<'left' | 'right'>('right');

  const { currentTheme } = useTheme();

  const stats = calculateCompleteConfigurationStats(building);
  const currentLevelRooms = building.levels[selectedLevel];

  // Filtrage des pièces basé sur la recherche et les filtres
  const filteredRooms = useMemo(() => {
    let filtered = currentLevelRooms;

    console.log('🔍 Filtrage - Filtres actifs:', activeFilters);
    console.log('🔍 Filtrage - Pièces avant filtrage:', filtered.length);

    // Filtrage par type d'appareil (seulement si un type est sélectionné)
    if (activeFilters.type) {
      console.log('🔍 Filtrage par type:', activeFilters.type);
      filtered = filtered.filter(room => {
        const hasDeviceType = room.devices.some(device => device.type === activeFilters.type);
        console.log(`🔍 Pièce ${room.name}: a des appareils de type ${activeFilters.type}?`, hasDeviceType);
        return hasDeviceType;
      });
      console.log('🔍 Pièces après filtrage par type:', filtered.length);
    }

    // Filtrage par recherche (seulement si une recherche est effectuée)
    if (searchQuery && searchQuery.trim().length > 0) {
      const query = searchQuery.toLowerCase().trim();
      console.log('🔍 Filtrage par recherche:', query);
      filtered = filtered.filter(room => {
        // Recherche dans le nom de la pièce
        if (room.name.toLowerCase().includes(query)) {
          return true;
        }
        
        // Recherche dans les appareils de la pièce
        return room.devices.some(device =>
          device.name.toLowerCase().includes(query) ||
          device.type.toLowerCase().includes(query)
        );
      });
      console.log('🔍 Pièces après filtrage par recherche:', filtered.length);
    }

    console.log('🔍 Résultat final:', filtered.map(r => r.name));
    return filtered;
  }, [currentLevelRooms, searchQuery, activeFilters.type]);

  // Calcul des statistiques avancées
  const advancedStats = useMemo(() => {
    const levelStats = {
      RDC: { rooms: 0, devices: 0, devicesOn: 0 },
      ETAGE: { rooms: 0, devices: 0, devicesOn: 0 },
      SOUS_SOL: { rooms: 0, devices: 0, devicesOn: 0 },
    };

    const deviceTypeStats = {
      light: 0,
      climate: 0,
      shutter: 0,
      appliance: 0,
    };

    // Calculer les statistiques par niveau
    Object.keys(building.levels).forEach((level) => {
      const rooms = building.levels[level as keyof typeof building.levels];
      levelStats[level as keyof typeof levelStats] = {
        rooms: rooms.length,
        devices: rooms.reduce((total, room) => total + room.devices.length, 0),
        devicesOn: rooms.reduce((total, room) => total + room.devices.filter(d => d.isOn).length, 0),
      };

      // Calculer les statistiques par type d'appareil
      rooms.forEach(room => {
        room.devices.forEach(device => {
          if (deviceTypeStats.hasOwnProperty(device.type)) {
            deviceTypeStats[device.type as keyof typeof deviceTypeStats]++;
          }
        });
      });
    });

    return { levelStats, deviceTypeStats };
  }, [building]);

  // Gestionnaires d'événements
  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // Réinitialiser les filtres de type si la recherche devient vide
    if (!query.trim()) {
      setActiveFilters(prev => ({ ...prev, type: null }));
    }
  };

  const handleFilterByType = (type: string | null) => {
    console.log('🔍 Filtrage par type:', type);
    setActiveFilters(prev => ({ ...prev, type }));
  };

  const handleFilterByLevel = (level: string | null) => {
    setActiveFilters(prev => ({ ...prev, level }));
  };

  const handleTabPress = (tab: string) => {
    if (tab === activeTab) return;
    
    setAnimationDirection(tab === 'home' ? 'right' : 'left');
    setActiveTab(tab);
  };

  const handleSettingsPress = () => {
    setActiveTab('settings');
  };

  const handleShowRooms = () => {
    setActiveTab('rooms');
  };

  const handleShowScenarios = () => {
    setActiveTab('scenarios');
  };

  const handleShowStats = () => {
    setShowAdvancedStats(true);
  };

  const handleShowAdvancedStats = () => {
    setShowAdvancedStats(false);
  };

  const handleQuickAction = (action: string) => {
    Alert.alert('Action rapide', `Action "${action}" déclenchée`);
  };

  const toggleDevice = async (roomId: string, deviceId: string) => {
    // Mise à jour immédiate de l'interface (mode hors ligne)
    setBuilding(prevBuilding => {
      const newBuilding = { ...prevBuilding };
      
      Object.keys(newBuilding.levels).forEach(level => {
        const rooms = newBuilding.levels[level as keyof typeof newBuilding.levels];
        const roomIndex = rooms.findIndex(room => room.id === roomId);
        
        if (roomIndex !== -1) {
          const deviceIndex = rooms[roomIndex].devices.findIndex(device => device.id === deviceId);
          
          if (deviceIndex !== -1) {
            const newState = !rooms[roomIndex].devices[deviceIndex].isOn;
            rooms[roomIndex].devices[deviceIndex].isOn = newState;
            
            // Si Modbus est connecté, envoyer la commande
            if (isModbusConnected) {
              try {
                const command: ModbusCommand = {
                  action: newState ? 'turnOn' : 'turnOff',
                  deviceId,
                  timestamp: new Date(),
                  userId: 'user-1',
                };
                
                modbusService.sendCommand(command).then(success => {
                  if (!success) {
                    console.log('⚠️ Commande Modbus échouée, mais interface mise à jour');
                  } else {
                    // Mettre à jour l'état connu pour éviter les fausses détections
                    deviceStateDetection.updateDeviceStateAfterAction(deviceId, newState);
                  }
                });
              } catch (error) {
                console.log('⚠️ Erreur Modbus, mais interface mise à jour:', error);
              }
            } else {
              console.log('📱 Mode hors ligne - Commande stockée localement');
            }
          }
        }
      });
      
      return newBuilding;
    });
  };

  const toggleRoomDevices = async (roomId: string, turnOn: boolean) => {
    // Mise à jour immédiate de l'interface (mode hors ligne)
    setBuilding(prevBuilding => {
      const newBuilding = { ...prevBuilding };
      
      Object.keys(newBuilding.levels).forEach(level => {
        const rooms = newBuilding.levels[level as keyof typeof newBuilding.levels];
        const roomIndex = rooms.findIndex(room => room.id === roomId);
        
        if (roomIndex !== -1) {
          const room = rooms[roomIndex];
          room.devices.forEach(device => {
            device.isOn = turnOn;
            
            // Si Modbus est connecté, envoyer les commandes
            if (isModbusConnected) {
              try {
                const command: ModbusCommand = {
                  action: turnOn ? 'turnOn' : 'turnOff',
                  deviceId: device.id,
                  timestamp: new Date(),
                  userId: 'user-1',
                };
                
                modbusService.sendCommand(command).then(success => {
                  if (!success) {
                    console.log(`⚠️ Commande Modbus échouée pour ${device.id}`);
                  }
                });
              } catch (error) {
                console.log(`⚠️ Erreur Modbus pour ${device.id}:`, error);
              }
            }
          });
          
          if (!isModbusConnected) {
            console.log(`📱 Mode hors ligne - ${room.devices.length} appareils mis à jour localement`);
          }
        }
      });
      
      return newBuilding;
    });
  };

  // Styles dynamiques basés sur le thème
  const dynamicStyles = StyleSheet.create({
    mainContainer: {
      flex: 1,
      backgroundColor: currentTheme.colors.background,
      paddingBottom: 100, // Espace pour la barre de navigation
    },
    container: {
      flex: 1,
      backgroundColor: currentTheme.colors.background,
    },
    roomsContainer: {
      flex: 1,
    },
    roomsContent: {
      padding: 16,
    },
    noResultsContainer: {
      alignItems: 'center',
      padding: 32,
    },
    noResultsText: {
      fontSize: 16,
      color: currentTheme.colors.textSecondary,
      textAlign: 'center',
      marginTop: 16,
      marginBottom: 24,
    },
    clearFiltersButton: {
      backgroundColor: currentTheme.colors.primary,
      paddingVertical: 12,
      paddingHorizontal: 24,
      borderRadius: 8,
    },
    clearFiltersButtonText: {
      color: '#fff',
      fontSize: 14,
      fontWeight: '600',
    },
    tabContent: {
      flex: 1,
      padding: 16,
    },
    tabContentScroll: {
      paddingBottom: 20,
    },
    modbusStatus: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: currentTheme.colors.surface,
      padding: 12,
      borderTopWidth: 1,
      borderTopColor: currentTheme.colors.border,
    },
    statusDot: {
      width: 8,
      height: 8,
      borderRadius: 4,
      marginRight: 8,
    },
    statusText: {
      fontSize: 12,
      color: currentTheme.colors.textSecondary,
    },
    queueIndicator: {
      marginLeft: 10,
    },
  });

  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  return (
    <View style={dynamicStyles.mainContainer}>
      <StatusBar 
        barStyle={currentTheme.id === 'dark' ? "light-content" : "dark-content"} 
        backgroundColor={currentTheme.colors.background} 
      />
      
      <ModernHeader
        apartmentName={building.name}
        totalLightsOn={stats.totalDevicesOn}
        totalLights={stats.totalDevices}
        totalEnergy={stats.totalDevicesOn * 0.5}
        totalRooms={stats.totalRooms}
        onSettingsPress={handleSettingsPress}
        isModbusConnected={isModbusConnected}
      />

      {/* Contenu principal avec animations */}
      <AnimatedTabView isVisible={activeTab === 'home'} direction={animationDirection}>
        <HomeView
          totalRooms={stats.totalRooms}
          totalDevices={stats.totalDevices}
          totalDevicesOn={stats.totalDevicesOn}
          selectedLevel={selectedLevel}
          onLevelChange={setSelectedLevel}
          onQuickAction={handleQuickAction}
          onShowRooms={handleShowRooms}
          onShowScenarios={handleShowScenarios}
          onShowStats={handleShowStats}
        />
      </AnimatedTabView>

      <AnimatedTabView isVisible={activeTab === 'rooms'} direction={animationDirection}>
        <ScrollView
          style={dynamicStyles.tabContent}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={dynamicStyles.tabContentScroll}
        >
          <RoomsView
            selectedLevel={selectedLevel}
            onLevelChange={setSelectedLevel}
            rooms={filteredRooms}
            searchQuery={searchQuery}
            activeFilters={activeFilters}
            onSearch={handleSearch}
            onFilterByType={handleFilterByType}
            onFilterByLevel={handleFilterByLevel}
            onToggleRoom={toggleRoomDevices}
            onToggleLight={toggleDevice}
          />
        </ScrollView>
      </AnimatedTabView>

      <AnimatedTabView isVisible={activeTab === 'scenarios'} direction={animationDirection}>
        <ScrollView
          style={dynamicStyles.tabContent}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={dynamicStyles.tabContentScroll}
        >
          <AutomationScenarios onExecuteScenario={(scenario) => {
            Alert.alert('Scénario', `Scénario "${scenario}" exécuté avec succès !`);
          }} />
        </ScrollView>
      </AnimatedTabView>

      <AnimatedTabView isVisible={activeTab === 'stats'} direction={animationDirection}>
        <ScrollView
          style={dynamicStyles.tabContent}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={dynamicStyles.tabContentScroll}
        >
          <AdvancedStats
            totalRooms={stats.totalRooms}
            totalDevices={stats.totalDevices}
            totalDevicesOn={stats.totalDevicesOn}
            levelStats={advancedStats.levelStats}
            deviceTypeStats={advancedStats.deviceTypeStats}
            onShowDetails={handleShowAdvancedStats}
          />
        </ScrollView>
      </AnimatedTabView>

      <AnimatedTabView isVisible={activeTab === 'settings'} direction={animationDirection}>
        <SettingsView building={building} setBuilding={setBuilding} />
      </AnimatedTabView>

      {/* Statut Modbus */}
      <View style={dynamicStyles.modbusStatus}>
        <View
          style={[
            dynamicStyles.statusDot,
            { backgroundColor: isModbusConnected ? currentTheme.colors.success : currentTheme.colors.warning },
          ]}
        />
        <Text style={dynamicStyles.statusText}>
          {isModbusConnected ? 'Modbus: Connecté' : 'Mode: Hors ligne'}
        </Text>
        {!isModbusConnected && (
          <Text style={[dynamicStyles.statusText, { fontSize: 10, marginLeft: 8 }]}>
            (Contrôle local)
          </Text>
        )}
        {modbusService.getQueueLength() > 0 && (
          <View style={dynamicStyles.queueIndicator}>
            <Text style={[dynamicStyles.statusText, { fontSize: 10, color: currentTheme.colors.warning }]}>
              {modbusService.getQueueLength()} cmd en attente
            </Text>
          </View>
        )}
      </View>

      {/* Barre de navigation en bas */}
      <BottomNavigation
        activeTab={activeTab}
        onTabPress={handleTabPress}
      />
    </View>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
