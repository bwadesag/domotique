import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  ScrollView,
  Alert,
} from 'react-native';
import { Apartment } from '../types/domotique';

interface ApartmentSelectorProps {
  apartments: Apartment[];
  selectedApartment: Apartment;
  onSelectApartment: (apartment: Apartment) => void;
}

export const ApartmentSelector: React.FC<ApartmentSelectorProps> = ({
  apartments,
  selectedApartment,
  onSelectApartment,
}) => {
  const [isModalVisible, setIsModalVisible] = React.useState(false);

  const handleApartmentSelect = (apartment: Apartment) => {
    onSelectApartment(apartment);
    setIsModalVisible(false);
    
    // Afficher une confirmation
    Alert.alert(
      'Appartement sélectionné',
      `Vous contrôlez maintenant ${apartment.name}`,
      [{ text: 'OK' }]
    );
  };

  const getTotalLights = (apartment: Apartment) => {
    return apartment.rooms.reduce((total, room) => total + room.lights.length, 0);
  };

  const getTotalRooms = (apartment: Apartment) => {
    return apartment.rooms.length;
  };

  return (
    <>
      {/* Sélecteur d'appartement */}
      <TouchableOpacity
        style={styles.selector}
        onPress={() => setIsModalVisible(true)}
      >
        <View style={styles.selectorContent}>
          <Text style={styles.selectorTitle}>🏠 {selectedApartment.name}</Text>
          <Text style={styles.selectorSubtitle}>
            {getTotalRooms(selectedApartment)} pièces • {getTotalLights(selectedApartment)} lumières
          </Text>
        </View>
        <Text style={styles.selectorArrow}>▼</Text>
      </TouchableOpacity>

      {/* Modal de sélection */}
      <Modal
        visible={isModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sélectionner un appartement</Text>
              <TouchableOpacity
                style={styles.closeButton}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>
            </View>

            <ScrollView style={styles.apartmentsList}>
              {apartments.map((apartment) => (
                <TouchableOpacity
                  key={apartment.id}
                  style={[
                    styles.apartmentItem,
                    apartment.id === selectedApartment.id && styles.selectedApartment,
                  ]}
                  onPress={() => handleApartmentSelect(apartment)}
                >
                  <View style={styles.apartmentInfo}>
                    <Text style={styles.apartmentName}>{apartment.name}</Text>
                    <Text style={styles.apartmentDetails}>
                      {apartment.address} • {apartment.totalArea}m²
                    </Text>
                    <Text style={styles.apartmentStats}>
                      {getTotalRooms(apartment)} pièces • {getTotalLights(apartment)} lumières
                    </Text>
                  </View>
                  
                  {apartment.id === selectedApartment.id && (
                    <View style={styles.selectedIndicator}>
                      <Text style={styles.selectedIndicatorText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setIsModalVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Annuler</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  selector: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 15,
    marginHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  selectorContent: {
    flex: 1,
  },
  selectorTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  selectorSubtitle: {
    fontSize: 14,
    color: '#666666',
  },
  selectorArrow: {
    fontSize: 16,
    color: '#999999',
    marginLeft: 10,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  closeButton: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#666666',
  },
  apartmentsList: {
    padding: 20,
  },
  apartmentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderRadius: 12,
    backgroundColor: '#f8f8f8',
    marginBottom: 10,
  },
  selectedApartment: {
    backgroundColor: '#e3f2fd',
    borderWidth: 2,
    borderColor: '#2196f3',
  },
  apartmentInfo: {
    flex: 1,
  },
  apartmentName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 4,
  },
  apartmentDetails: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 2,
  },
  apartmentStats: {
    fontSize: 12,
    color: '#999999',
  },
  selectedIndicator: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#2196f3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  selectedIndicatorText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  cancelButton: {
    backgroundColor: '#f5f5f5',
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '600',
  },
});
