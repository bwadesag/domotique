import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';
import { Ionicons, FontAwesome5 } from '@expo/vector-icons';
import { Room, LightDevice } from '../types/realDomotique';
import ConfigurationDetails from './ConfigurationDetails';

interface RoomCardProps {
  room: Room;
  onToggleRoom: (roomId: string, turnOn: boolean) => void;
  onToggleLight: (roomId: string, deviceId: string) => void;
  showFilteredDevicesOnly?: boolean;
}

export const RoomCard: React.FC<RoomCardProps> = ({
  room,
  onToggleRoom,
  onToggleLight,
  showFilteredDevicesOnly = false,
}) => {
  const [selectedDevice, setSelectedDevice] = useState<LightDevice | null>(null);
  // Obtenir l'icône pour le type de pièce basé sur le nom
  const getRoomIcon = (roomName: string) => {
    const name = roomName.toLowerCase();
    if (name.includes('salon')) return 'couch';
    if (name.includes('chambre')) return 'bed';
    if (name.includes('cuisine')) return 'utensils';
    if (name.includes('bath') || name.includes('sdb')) return 'bath';
    if (name.includes('wc')) return 'toilet';
    if (name.includes('bureau')) return 'briefcase';
    if (name.includes('cinema') || name.includes('cine')) return 'film';
    if (name.includes('gym')) return 'dumbbell';
    if (name.includes('piscine')) return 'swimming-pool';
    if (name.includes('spa')) return 'hot-tub';
    if (name.includes('cave')) return 'wine-bottle';
    if (name.includes('hall')) return 'door-open';
    if (name.includes('escalier')) return 'stairs';
    if (name.includes('balcon') || name.includes('terrasse')) return 'umbrella-beach';
    return 'home';
  };

  // Obtenir l'icône pour le type d'appareil
  const getDeviceIcon = (type: string) => {
    switch (type) {
      case 'light': return 'bulb';
      case 'climate': return 'thermometer';
      case 'shutter': return 'open';
      case 'appliance': return 'flash';
      default: return 'bulb';
    }
  };

  const devicesOn = room.devices.filter(device => device.isOn).length;
  const totalDevices = room.devices.length;

  // Fonction pour obtenir la couleur du statut
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return '#4CAF50';
      case 'ERROR': return '#F44336';
      case 'UNKNOWN': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  // Fonction pour obtenir la couleur du STAT SA
  const getStatSAColor = (color?: string) => {
    switch (color) {
      case 'blue': return '#2196F3';
      case 'teal': return '#009688';
      case 'green': return '#4CAF50';
      case 'red': return '#F44336';
      case 'orange': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

  return (
    <View style={styles.roomCard}>
      <View style={styles.roomHeader}>
        <View style={styles.roomInfo}>
          <View style={styles.roomIconContainer}>
            <FontAwesome5 name={getRoomIcon(room.name)} size={20} color="#ffffff" />
          </View>
          <View style={styles.roomDetails}>
            <Text style={styles.roomName}>{room.name}</Text>
            <Text style={styles.roomStats}>
              {showFilteredDevicesOnly 
                ? `${room.devices.length} appareils filtrés • ${room.area}m² • ${room.level}`
                : `${totalDevices} appareils • ${room.area}m² • ${room.level}`
              }
            </Text>
          </View>
        </View>
        
        <View style={styles.roomControls}>
          <View style={styles.switchContainer}>
            <Text style={styles.switchLabel}>Tout allumer</Text>
            <Switch
              value={devicesOn === totalDevices && totalDevices > 0}
              onValueChange={(value) => onToggleRoom(room.id, value)}
              trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
              thumbColor={devicesOn === totalDevices && totalDevices > 0 ? '#ffffff' : '#ffffff'}
              ios_backgroundColor="#E0E0E0"
            />
          </View>
        </View>
      </View>

      {/* Indicateur d'appareils allumés - maintenant séparé et plus visible */}
      <View style={styles.devicesStatusContainer}>
        <View style={styles.devicesStatus}>
          <Ionicons name="bulb" size={16} color="#4CAF50" />
          <Text style={styles.devicesStatusText}>
            {showFilteredDevicesOnly 
              ? `${room.devices.filter(d => d.isOn).length}/${room.devices.length} appareils allumés`
              : `${devicesOn}/${totalDevices} appareils allumés`
            }
          </Text>
        </View>
        {showFilteredDevicesOnly && (
          <View style={styles.filterIndicator}>
            <Ionicons name="filter" size={14} color="#FF9800" />
            <Text style={styles.filterIndicatorText}>Filtré</Text>
          </View>
        )}
      </View>

      {/* Appareils de la pièce avec design moderne */}
      <View style={styles.devicesContainer}>
        {room.devices.map((device) => (
          <TouchableOpacity
            key={device.id}
            style={[
              styles.deviceItem,
              device.isOn ? styles.deviceOn : styles.deviceOff,
            ]}
            onPress={() => onToggleLight(room.id, device.id)}
            onLongPress={() => setSelectedDevice(device)}
            activeOpacity={0.7}
          >
            <View style={styles.deviceInfo}>
              <View style={styles.deviceHeader}>
                <Ionicons 
                  name={getDeviceIcon(device.type)} 
                  size={18} 
                  color={device.isOn ? '#4CAF50' : '#999'} 
                />
                <Text style={[
                  styles.deviceName,
                  device.isOn ? styles.deviceNameOn : styles.deviceNameOff
                ]}>
                  {device.name}
                </Text>
              </View>
              
              <View style={styles.deviceDetails}>
                <Text style={styles.deviceType}>{device.type}</Text>
                {device.type === 'climate' && device.temperature && (
                  <Text style={styles.deviceValue}>{device.temperature}°C</Text>
                )}
                {device.type === 'shutter' && device.position !== undefined && (
                  <Text style={styles.deviceValue}>{device.position}%</Text>
                )}
                {/* Indicateurs de statut de configuration - MASQUÉS pour l'APK */}
                {/* 
                <View style={styles.statusIndicators}>
                  <View style={[
                    styles.statusBadge,
                    { backgroundColor: getStatusColor(device.modbus.status) }
                  ]}>
                    <Text style={styles.statusBadgeText}>{device.modbus.status}</Text>
                  </View>
                  {device.modbus.statSAColor && (
                    <View style={[
                      styles.statusBadge,
                      { backgroundColor: getStatSAColor(device.modbus.statSAColor) }
                    ]}>
                      <Text style={styles.statusBadgeText}>
                        SA{device.modbus.statSAValue || ''}
                      </Text>
                    </View>
                  )}
                </View>
                */}
              </View>
            </View>
            
            <View style={styles.deviceStatus}>
              <Switch
                value={device.isOn}
                onValueChange={() => onToggleLight(room.id, device.id)}
                trackColor={{ false: '#E0E0E0', true: '#4CAF50' }}
                thumbColor={device.isOn ? '#ffffff' : '#ffffff'}
                ios_backgroundColor="#E0E0E0"
              />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Modal de détails de configuration */}
      {selectedDevice && (
        <ConfigurationDetails
          device={selectedDevice}
          onClose={() => setSelectedDevice(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  roomCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  roomHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  roomInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    marginRight: 12,
  },
  roomIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2196F3',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 15,
  },
  roomDetails: {
    flex: 1,
  },
  roomName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  roomStats: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 18,
  },
  devicesStatusContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#f8f9fa',
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e9ecef',
  },
  devicesStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 1,
  },
  devicesStatusText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  filterIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    backgroundColor: '#FFF3E0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  filterIndicatorText: {
    fontSize: 12,
    color: '#FF9800',
    fontWeight: '600',
  },
  roomControls: {
    flexDirection: 'row',
    gap: 8,
    flexShrink: 0,
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  switchLabel: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },
  devicesContainer: {
    gap: 12,
  },
  deviceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    backgroundColor: '#fafafa',
  },
  deviceOn: {
    backgroundColor: '#f0f8f0',
    borderColor: '#4CAF50',
  },
  deviceOff: {
    backgroundColor: '#fafafa',
    borderColor: '#e0e0e0',
  },
  deviceInfo: {
    flex: 1,
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
    gap: 10,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  deviceNameOn: {
    color: '#2e7d32',
  },
  deviceNameOff: {
    color: '#666666',
  },
  deviceDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  deviceType: {
    fontSize: 14,
    color: '#666666',
  },
  deviceValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333333',
  },
  deviceStatus: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  statusIndicators: {
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
  },
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    minWidth: 30,
    alignItems: 'center',
  },
  statusBadgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
});
