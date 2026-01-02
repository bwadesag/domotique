import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface AutomationScenariosProps {
  onExecuteScenario: (scenario: string) => void;
}

interface Scenario {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  actions: string[];
}

export const AutomationScenarios: React.FC<AutomationScenariosProps> = ({
  onExecuteScenario,
}) => {
  const [activeScenarios, setActiveScenarios] = useState<string[]>([]);

  const scenarios: Scenario[] = [
    {
      id: 'morning',
      name: 'Mode Matin',
      description: 'Réveil progressif avec éclairage et climatisation',
      icon: 'sunny',
      color: '#FF9500',
      actions: ['Éclairage progressif', 'Climatisation 22°C', 'Volets ouverts'],
    },
    {
      id: 'away',
      name: 'Mode Absence',
      description: 'Économie d\'énergie et sécurité',
      icon: 'lock-closed',
      color: '#FF3B30',
      actions: ['Éclairage éteint', 'Climatisation éteinte', 'Volets fermés'],
    },
    {
      id: 'evening',
      name: 'Mode Soirée',
      description: 'Ambiance détente et confort',
      icon: 'moon',
      color: '#5856D6',
      actions: ['Éclairage d\'ambiance', 'Climatisation 24°C', 'Volets fermés'],
    },
    {
      id: 'night',
      name: 'Mode Nuit',
      description: 'Sommeil et économie d\'énergie',
      icon: 'bed',
      color: '#34C759',
      actions: ['Éclairage minimal', 'Climatisation 20°C', 'Volets fermés'],
    },
    {
      id: 'party',
      name: 'Mode Fête',
      description: 'Ambiance festive et éclairage dynamique',
      icon: 'musical-notes',
      color: '#FF2D92',
      actions: ['Éclairage coloré', 'Climatisation 23°C', 'Volets ouverts'],
    },
    {
      id: 'work',
      name: 'Mode Travail',
      description: 'Productivité et concentration',
      icon: 'briefcase',
      color: '#007AFF',
      actions: ['Éclairage optimal', 'Climatisation 21°C', 'Volets ouverts'],
    },
  ];

  const handleScenarioPress = (scenario: Scenario) => {
    if (activeScenarios.includes(scenario.id)) {
      // Désactiver le scénario
      setActiveScenarios(activeScenarios.filter(id => id !== scenario.id));
      Alert.alert(
        'Scénario désactivé',
        `${scenario.name} a été désactivé`,
        [{ text: 'OK' }]
      );
    } else {
      // Activer le scénario
      setActiveScenarios([...activeScenarios, scenario.id]);
      onExecuteScenario(scenario.id);
      Alert.alert(
        'Scénario activé',
        `${scenario.name} a été activé avec succès !`,
        [{ text: 'OK' }]
      );
    }
  };

  const isScenarioActive = (scenarioId: string) => activeScenarios.includes(scenarioId);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Scénarios d'automatisation</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Ionicons name="help-circle" size={20} color="#007AFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.scenariosContainer}>
        {scenarios.map((scenario) => (
          <TouchableOpacity
            key={scenario.id}
            style={[
              styles.scenarioCard,
              isScenarioActive(scenario.id) && styles.scenarioCardActive,
            ]}
            onPress={() => handleScenarioPress(scenario)}
          >
            <View style={styles.scenarioHeader}>
              <View
                style={[
                  styles.scenarioIcon,
                  { backgroundColor: scenario.color },
                  isScenarioActive(scenario.id) && styles.scenarioIconActive,
                ]}
              >
                <Ionicons
                  name={scenario.icon as any}
                  size={24}
                  color="#fff"
                />
              </View>
              <View style={styles.scenarioStatus}>
                {isScenarioActive(scenario.id) && (
                  <View style={styles.activeIndicator}>
                    <Ionicons name="checkmark-circle" size={16} color="#34C759" />
                  </View>
                )}
              </View>
            </View>

            <Text style={styles.scenarioName}>{scenario.name}</Text>
            <Text style={styles.scenarioDescription}>{scenario.description}</Text>

            <View style={styles.actionsContainer}>
              {scenario.actions.map((action, index) => (
                <View key={index} style={styles.actionItem}>
                  <Ionicons name="checkmark" size={12} color="#34C759" />
                  <Text style={styles.actionText}>{action}</Text>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={[
                styles.executeButton,
                isScenarioActive(scenario.id) && styles.executeButtonActive,
              ]}
              onPress={() => handleScenarioPress(scenario)}
            >
              <Text
                style={[
                  styles.executeButtonText,
                  isScenarioActive(scenario.id) && styles.executeButtonTextActive,
                ]}
              >
                {isScenarioActive(scenario.id) ? 'Actif' : 'Activer'}
              </Text>
            </TouchableOpacity>
          </TouchableOpacity>
        ))}
      </View>

      {/* Statistiques des scénarios */}
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{activeScenarios.length}</Text>
          <Text style={styles.statLabel}>Scénarios actifs</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>{scenarios.length}</Text>
          <Text style={styles.statLabel}>Scénarios disponibles</Text>
        </View>
        <View style={styles.statItem}>
          <Text style={styles.statNumber}>
            {Math.round((activeScenarios.length / scenarios.length) * 100)}%
          </Text>
          <Text style={styles.statLabel}>Utilisation</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    padding: 16,
    marginBottom: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  helpButton: {
    padding: 8,
  },
  scenariosContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  scenarioCard: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    borderRadius: 16,
    width: '48%',
    marginBottom: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  scenarioCardActive: {
    backgroundColor: '#f0f8ff',
    borderColor: '#007AFF',
  },
  scenarioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  scenarioIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  scenarioIconActive: {
    opacity: 0.8,
  },
  scenarioStatus: {
    alignItems: 'flex-end',
  },
  activeIndicator: {
    marginTop: 4,
  },
  scenarioName: {
    fontSize: 16,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  scenarioDescription: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
    lineHeight: 16,
  },
  actionsContainer: {
    marginBottom: 16,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  actionText: {
    fontSize: 11,
    color: '#666',
    marginLeft: 6,
  },
  executeButton: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  executeButtonActive: {
    backgroundColor: '#34C759',
  },
  executeButtonText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  executeButtonTextActive: {
    color: '#fff',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#007AFF',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
});

