// Données de configuration complètes du bâtiment NYOM avec toutes les informations du tableau
import { Building } from '../types/realDomotique';
import { nyomConfigurationData } from './nyomConfigurationData';
import { etageRooms, sousSolRooms } from './nyomEtageSousSolData';

// Construction du bâtiment complet avec toutes les données
export const nyomCompleteConfigurationData: Building = {
  ...nyomConfigurationData,
  levels: {
    ...nyomConfigurationData.levels,
    ETAGE: etageRooms,
    SOUS_SOL: sousSolRooms
  },
  totalRooms: 36, // Total de toutes les pièces (17 RDC + 16 Étage + 3 Sous-sol)
  totalDevices: 0 // Sera calculé automatiquement
};

// Fonction pour calculer les statistiques complètes
export const calculateCompleteConfigurationStats = (building: Building) => {
  let totalDevices = 0;
  let totalDevicesOn = 0;
  let totalRooms = 0;
  let devicesByType = {
    light: 0,
    climate: 0,
    shutter: 0,
    appliance: 0
  };
  let devicesByStatus = {
    ok: 0,
    error: 0,
    unknown: 0
  };
  let devicesByStatSA = {
    blue: 0,
    teal: 0,
    green: 0,
    red: 0,
    orange: 0,
    none: 0
  };

  Object.values(building.levels).forEach(level => {
    level.forEach(room => {
      totalRooms++;
      totalDevices += room.devices.length;
      totalDevicesOn += room.devices.filter(device => device.isOn).length;
      
      room.devices.forEach(device => {
        // Compter par type
        devicesByType[device.type]++;
        
        // Compter par statut
        if (device.modbus.status === 'OK') devicesByStatus.ok++;
        else if (device.modbus.status === 'ERROR') devicesByStatus.error++;
        else devicesByStatus.unknown++;
        
        // Compter par couleur STAT SA
        if (device.modbus.statSAColor) {
          devicesByStatSA[device.modbus.statSAColor]++;
        } else {
          devicesByStatSA.none++;
        }
      });
    });
  });

  return {
    totalRooms,
    totalDevices,
    totalDevicesOn,
    devicesByType,
    devicesByStatus,
    devicesByStatSA
  };
};

// Fonction pour obtenir les statistiques par niveau
export const getLevelStats = (building: Building) => {
  const stats: { [key: string]: any } = {};
  
  Object.entries(building.levels).forEach(([levelName, rooms]) => {
    let totalDevices = 0;
    let totalDevicesOn = 0;
    let totalArea = 0;
    
    rooms.forEach(room => {
      totalDevices += room.devices.length;
      totalDevicesOn += room.devices.filter(device => device.isOn).length;
      totalArea += room.area || 0;
    });
    
    stats[levelName] = {
      rooms: rooms.length,
      totalDevices,
      totalDevicesOn,
      totalArea,
      averageDevicesPerRoom: rooms.length > 0 ? Math.round(totalDevices / rooms.length) : 0
    };
  });
  
  return stats;
};

// Fonction pour obtenir les informations détaillées d'un interrupteur
export const getInterrupteurDetails = (building: Building, interrupteurId: string) => {
  for (const level of Object.values(building.levels)) {
    for (const room of level) {
      const device = room.devices.find(d => d.id === interrupteurId);
      if (device) {
        return {
          device,
          room,
          level: room.level
        };
      }
    }
  }
  return null;
};

// Fonction pour filtrer les appareils par statut
export const getDevicesByStatus = (building: Building, status: 'OK' | 'ERROR' | 'UNKNOWN') => {
  const devices: any[] = [];
  
  Object.values(building.levels).forEach(level => {
    level.forEach(room => {
      room.devices
        .filter(device => device.modbus.status === status)
        .forEach(device => {
          devices.push({
            device,
            room,
            level: room.level
          });
        });
    });
  });
  
  return devices;
};

// Fonction pour filtrer les appareils par couleur STAT SA
export const getDevicesByStatSAColor = (building: Building, color: 'blue' | 'teal' | 'green' | 'red' | 'orange' | 'none') => {
  const devices: any[] = [];
  
  Object.values(building.levels).forEach(level => {
    level.forEach(room => {
      room.devices
        .filter(device => device.modbus.statSAColor === color)
        .forEach(device => {
          devices.push({
            device,
            room,
            level: room.level
          });
        });
    });
  });
  
  return devices;
};
