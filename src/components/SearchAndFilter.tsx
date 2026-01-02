import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface SearchAndFilterProps {
  onSearch: (query: string) => void;
  onFilterByType: (type: string | null) => void;
  onFilterByLevel: (level: string | null) => void;
  activeFilters: {
    type: string | null;
    level: string | null;
  };
}

export const SearchAndFilter: React.FC<SearchAndFilterProps> = ({
  onSearch,
  onFilterByType,
  onFilterByLevel,
  activeFilters,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const deviceTypes = [
    { key: 'light', label: 'Éclairage', icon: 'bulb' },
    { key: 'climate', label: 'Climatisation', icon: 'thermometer' },
    { key: 'shutter', label: 'Volets', icon: 'open' },
    { key: 'appliance', label: 'Appareils', icon: 'flash' },
  ];

  const levels = [
    { key: 'RDC', label: 'Rez-de-chaussée', icon: 'home' },
    { key: 'ETAGE', label: 'Étage', icon: 'business' },
    { key: 'SOUS_SOL', label: 'Sous-sol', icon: 'layers' },
  ];

  const handleSearch = (text: string) => {
    console.log('🔍 SearchAndFilter - handleSearch appelé avec:', text);
    setSearchQuery(text);
    // Délai pour éviter trop d'appels pendant la frappe
    const timeoutId = setTimeout(() => {
      console.log('🔍 SearchAndFilter - Appel onSearch avec:', text);
      onSearch(text);
    }, 300);
    
    return () => clearTimeout(timeoutId);
  };

  const clearFilters = () => {
    onFilterByType(null);
    onFilterByLevel(null);
    setSearchQuery('');
    onSearch('');
  };

  return (
    <View style={styles.container}>
      {/* Barre de recherche */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#666" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Rechercher une pièce ou un appareil..."
          value={searchQuery}
          onChangeText={handleSearch}
          placeholderTextColor="#999"
        />
        {searchQuery.length > 0 && (
          <TouchableOpacity onPress={() => handleSearch('')} style={styles.clearButton}>
            <Ionicons name="close-circle" size={20} color="#666" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filtres par type d'appareil */}
      <View style={styles.filterSection}>
        <Text style={styles.filterTitle}>Type d'appareil</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterScroll}>
          {deviceTypes.map((type) => (
            <TouchableOpacity
              key={type.key}
              style={[
                styles.filterChip,
                activeFilters.type === type.key && styles.filterChipActive,
              ]}
              onPress={() => {
                const newType = activeFilters.type === type.key ? null : type.key;
                console.log('🔍 SearchAndFilter - Filtre par type cliqué:', type.key, '-> Nouveau type:', newType);
                onFilterByType(newType);
              }}
            >
              <Ionicons
                name={type.icon as any}
                size={16}
                color={activeFilters.type === type.key ? '#fff' : '#666'}
              />
              <Text
                style={[
                  styles.filterChipText,
                  activeFilters.type === type.key && styles.filterChipTextActive,
                ]}
              >
                {type.label}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Filtres par niveau - Supprimé car géré par le sélecteur de niveau */}

      {/* Bouton de réinitialisation des filtres */}
      {(activeFilters.type || searchQuery.length > 0) && (
        <TouchableOpacity style={styles.clearFiltersButton} onPress={clearFilters}>
          <Ionicons name="refresh" size={16} color="#fff" />
          <Text style={styles.clearFiltersText}>Réinitialiser les filtres</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    borderRadius: 12,
    paddingHorizontal: 12,
    marginBottom: 16,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    height: 44,
    fontSize: 16,
    color: '#333',
  },
  clearButton: {
    padding: 4,
  },
  filterSection: {
    marginBottom: 16,
  },
  filterTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 8,
  },
  filterScroll: {
    flexDirection: 'row',
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  filterChipActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  filterChipText: {
    fontSize: 14,
    color: '#666',
    marginLeft: 6,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#fff',
  },
  clearFiltersButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF3B30',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignSelf: 'center',
  },
  clearFiltersText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
});
