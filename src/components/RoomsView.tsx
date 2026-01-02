import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { SearchAndFilter } from './SearchAndFilter';
import { RoomCard } from './RoomCard';
import { Room, LightDevice } from '../types/realDomotique';

interface RoomsViewProps {
  selectedLevel: 'RDC' | 'ETAGE' | 'SOUS_SOL';
  onLevelChange: (level: 'RDC' | 'ETAGE' | 'SOUS_SOL') => void;
  rooms: Room[];
  searchQuery: string;
  activeFilters: {
    type: string | null;
    level: string | null;
  };
  onSearch: (query: string) => void;
  onFilterByType: (type: string | null) => void;
  onFilterByLevel: (level: string | null) => void;
  onToggleRoom: (roomId: string, turnOn: boolean) => void;
  onToggleLight: (roomId: string, deviceId: string) => void;
}

export const RoomsView: React.FC<RoomsViewProps> = ({
  selectedLevel,
  onLevelChange,
  rooms,
  searchQuery,
  activeFilters,
  onSearch,
  onFilterByType,
  onFilterByLevel,
  onToggleRoom,
  onToggleLight,
}) => {
  const levels = [
    { key: 'RDC', label: 'Rez-de-chaussée', icon: 'home' },
    { key: 'ETAGE', label: 'Étage', icon: 'business' },
    { key: 'SOUS_SOL', label: 'Sous-sol', icon: 'layers' },
  ];

  // Fonction pour filtrer les appareils par type dans chaque pièce
  const getFilteredRooms = () => {
    if (!activeFilters.type) {
      return rooms; // Si aucun filtre de type, afficher toutes les pièces avec tous leurs appareils
    }

    return rooms.map(room => ({
      ...room,
      devices: room.devices.filter(device => device.type === activeFilters.type)
    })).filter(room => room.devices.length > 0); // Ne garder que les pièces qui ont des appareils du type filtré
  };

  const filteredRooms = getFilteredRooms();

  return (
    <View style={styles.container}>
      {/* Sélecteur de niveau */}
      <View style={styles.levelSelector}>
        {levels.map((level) => (
          <TouchableOpacity
            key={level.key}
            style={[
              styles.levelButton,
              selectedLevel === level.key && styles.levelButtonActive,
            ]}
            onPress={() => onLevelChange(level.key as 'RDC' | 'ETAGE' | 'SOUS_SOL')}
          >
            <Ionicons
              name={level.icon as any}
              size={16}
              color={selectedLevel === level.key ? '#fff' : '#666'}
              style={styles.levelIcon}
            />
            <Text
              style={[
                styles.levelButtonText,
                selectedLevel === level.key && styles.levelButtonTextActive,
              ]}
            >
              {level.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Recherche et filtres */}
      <SearchAndFilter
        onSearch={onSearch}
        onFilterByType={onFilterByType}
        onFilterByLevel={onFilterByLevel}
        activeFilters={activeFilters}
      />

      {/* Indicateur de filtre actif */}
      {activeFilters.type && (
        <View style={styles.filterIndicator}>
          <Ionicons name="filter" size={16} color="#007AFF" />
          <Text style={styles.filterIndicatorText}>
            Affichage des appareils de type : <Text style={styles.filterTypeText}>{activeFilters.type}</Text>
          </Text>
        </View>
      )}

      {/* Liste des pièces avec appareils filtrés */}
      <View style={styles.roomsContainer}>
        {filteredRooms.length > 0 ? (
          filteredRooms.map((room) => (
            <RoomCard
              key={room.id}
              room={room}
              onToggleRoom={onToggleRoom}
              onToggleLight={onToggleLight}
              showFilteredDevicesOnly={!!activeFilters.type}
            />
          ))
        ) : (
          <View style={styles.noResultsContainer}>
            <Ionicons name="search" size={48} color="#ccc" />
            <Text style={styles.noResultsText}>
              {activeFilters.type 
                ? `Aucun appareil de type "${activeFilters.type}" trouvé dans les pièces actuelles`
                : "Aucune pièce trouvée avec les critères actuels"
              }
            </Text>
            <TouchableOpacity
              style={styles.clearFiltersButton}
              onPress={() => {
                onSearch('');
                onFilterByType(null);
                onFilterByLevel(null);
              }}
            >
              <Text style={styles.clearFiltersButtonText}>Effacer les filtres</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  levelSelector: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  levelButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginHorizontal: 4,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
  },
  levelButtonActive: {
    backgroundColor: '#007AFF',
  },
  levelIcon: {
    marginRight: 8,
  },
  levelButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  levelButtonTextActive: {
    color: '#fff',
  },
  filterIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f8ff',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  filterIndicatorText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 8,
  },
  filterTypeText: {
    fontWeight: '600',
    color: '#007AFF',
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
    color: '#666',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 24,
  },
  clearFiltersButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
  },
  clearFiltersButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
});
