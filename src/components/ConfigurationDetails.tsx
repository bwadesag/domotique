import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { LightDevice } from '../types/realDomotique';

interface ConfigurationDetailsProps {
  device: LightDevice;
  onClose: () => void;
}

const ConfigurationDetails: React.FC<ConfigurationDetailsProps> = ({ device, onClose }) => {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'OK': return '#4CAF50';
      case 'ERROR': return '#F44336';
      case 'UNKNOWN': return '#FF9800';
      default: return '#9E9E9E';
    }
  };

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
    <View style={styles.overlay}>
      <View style={styles.modal}>
        <ScrollView style={styles.scrollView}>
          <Text style={styles.title}>Configuration Détaillée</Text>
          
          {/* Informations de base */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Informations Générales</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Nom:</Text>
              <Text style={styles.value}>{device.name}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Type:</Text>
              <Text style={styles.value}>{device.type.toUpperCase()}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Désignation:</Text>
              <Text style={styles.value}>{device.modbus.designation}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Item:</Text>
              <Text style={styles.value}>{device.modbus.itemNumber}</Text>
            </View>
          </View>

          {/* Configuration Modbus */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Configuration Modbus</Text>
            <View style={styles.row}>
              <Text style={styles.label}>RTU Address:</Text>
              <Text style={styles.value}>{device.modbus.rtuAddress}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Modbus A-1051:</Text>
              <Text style={styles.value}>{device.modbus.modbusA1051}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Address RTU:</Text>
              <Text style={styles.value}>{device.modbus.addressRTU}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Relais:</Text>
              <Text style={styles.value}>{device.modbus.relayNumber}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>ICT:</Text>
              <Text style={styles.value}>{device.modbus.ict || 'N/A'}</Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>Racc:</Text>
              <Text style={styles.value}>{device.modbus.racc}</Text>
            </View>
          </View>

          {/* Statuts */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Statuts</Text>
            <View style={styles.row}>
              <Text style={styles.label}>Status OK:</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatusColor(device.modbus.status) }]}>
                <Text style={styles.statusText}>{device.modbus.status}</Text>
              </View>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>OK Status:</Text>
              <Text style={[styles.value, { color: device.modbus.okStatus === 'OK' ? '#4CAF50' : '#F44336' }]}>
                {device.modbus.okStatus || 'N/A'}
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>FoncT%:</Text>
              <Text style={[styles.value, { color: device.modbus.funcStatus === 'OK' ? '#4CAF50' : '#F44336' }]}>
                {device.modbus.funcStatus || 'N/A'}
              </Text>
            </View>
            <View style={styles.row}>
              <Text style={styles.label}>STAT SA:</Text>
              <View style={[styles.statusBadge, { backgroundColor: getStatSAColor(device.modbus.statSAColor) }]}>
                <Text style={styles.statusText}>
                  {device.modbus.statSAValue || 'N/A'}
                </Text>
              </View>
            </View>
          </View>

          {/* Propriétés spécifiques */}
          {(device.temperature !== undefined || device.position !== undefined || device.brightness !== undefined) && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Propriétés Spécifiques</Text>
              {device.temperature !== undefined && (
                <View style={styles.row}>
                  <Text style={styles.label}>Température:</Text>
                  <Text style={styles.value}>{device.temperature}°C</Text>
                </View>
              )}
              {device.position !== undefined && (
                <View style={styles.row}>
                  <Text style={styles.label}>Position:</Text>
                  <Text style={styles.value}>{device.position}%</Text>
                </View>
              )}
              {device.brightness !== undefined && (
                <View style={styles.row}>
                  <Text style={styles.label}>Luminosité:</Text>
                  <Text style={styles.value}>{device.brightness}%</Text>
                </View>
              )}
            </View>
          )}
        </ScrollView>
        
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Fermer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    borderRadius: 10,
    padding: 20,
    margin: 20,
    maxHeight: '80%',
    width: '90%',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  scrollView: {
    maxHeight: '70%',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
    color: '#333',
  },
  section: {
    marginBottom: 20,
    padding: 15,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
    paddingVertical: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#666',
    flex: 1,
  },
  value: {
    fontSize: 14,
    color: '#333',
    flex: 2,
    textAlign: 'right',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    minWidth: 50,
    alignItems: 'center',
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  closeButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  closeButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ConfigurationDetails;
