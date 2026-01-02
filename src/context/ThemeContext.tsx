import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Theme, themes, getDefaultTheme } from '../config/theme';

interface ThemeContextType {
  currentTheme: Theme;
  isDarkMode: boolean;
  isLoading: boolean;
  setTheme: (themeId: string) => void;
  toggleDarkMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [currentTheme, setCurrentTheme] = useState<Theme>(getDefaultTheme());
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lastSelectedTheme, setLastSelectedTheme] = useState<string>('default');
  const [isLoading, setIsLoading] = useState(false);

  // Charger les préférences sauvegardées au démarrage
  useEffect(() => {
    loadThemePreferences();
  }, []);

  // Appliquer le thème sombre automatiquement si activé
  useEffect(() => {
    if (isDarkMode) {
      const darkTheme = themes.find(theme => theme.id === 'dark');
      if (darkTheme) {
        setCurrentTheme(darkTheme);
      }
    } else {
      // Retourner au thème précédemment sélectionné
      const theme = themes.find(t => t.id === lastSelectedTheme);
      if (theme) {
        setCurrentTheme(theme);
      }
    }
  }, [isDarkMode, lastSelectedTheme]);

  const loadThemePreferences = async () => {
    try {
      const savedThemeId = await AsyncStorage.getItem('selectedTheme');
      const savedDarkMode = await AsyncStorage.getItem('isDarkMode');
      
      if (savedThemeId) {
        setLastSelectedTheme(savedThemeId);
        const theme = themes.find(t => t.id === savedThemeId);
        if (theme) {
          setCurrentTheme(theme);
        }
      }
      
      if (savedDarkMode) {
        setIsDarkMode(JSON.parse(savedDarkMode));
      }
    } catch (error) {
      console.error('Erreur lors du chargement des préférences de thème:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveThemePreferences = async (themeId: string, darkMode: boolean) => {
    try {
      await AsyncStorage.setItem('selectedTheme', themeId);
      await AsyncStorage.setItem('isDarkMode', JSON.stringify(darkMode));
    } catch (error) {
      console.error('Erreur lors de la sauvegarde des préférences de thème:', error);
    }
  };

  const setTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (theme && theme.colors) {
      setLastSelectedTheme(themeId);
      if (!isDarkMode) {
        setCurrentTheme(theme);
      }
      saveThemePreferences(themeId, isDarkMode);
    } else {
      console.error('Thème invalide:', themeId);
    }
  };

  const toggleDarkMode = () => {
    const newDarkMode = !isDarkMode;
    setIsDarkMode(newDarkMode);
    
    if (newDarkMode) {
      // Activer le mode sombre
      const darkTheme = themes.find(theme => theme.id === 'dark');
      if (darkTheme && darkTheme.colors) {
        setCurrentTheme(darkTheme);
      }
    } else {
      // Désactiver le mode sombre - retourner au thème précédent
      const theme = themes.find(t => t.id === lastSelectedTheme);
      if (theme) {
        setCurrentTheme(theme);
      }
    }
    
    saveThemePreferences(lastSelectedTheme, newDarkMode);
  };

  const value: ThemeContextType = {
    currentTheme,
    isDarkMode,
    isLoading,
    setTheme,
    toggleDarkMode,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
