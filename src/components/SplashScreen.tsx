import React, { useEffect, useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { Video, ResizeMode } from 'expo-av';

const { width, height } = Dimensions.get('window');

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  const progressAnim = useRef(new Animated.Value(0)).current;

  const loadingDuration = 4000; // 4 secondes pour un effet plus élégant

  useEffect(() => {
    // Animation de la barre de progression
    Animated.timing(progressAnim, {
      toValue: 1,
      duration: loadingDuration,
      useNativeDriver: false,
    }).start();

    // Fin du splash screen
    const timer = setTimeout(() => {
      onFinish();
    }, loadingDuration + 800);

    return () => {
      clearTimeout(timer);
    };
  }, [progressAnim, onFinish]);

  const handleVideoEnd = () => {
    // La vidéo se répète automatiquement
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />
      
      {/* Vidéo en arrière-plan qui prend tout l'écran */}
      <View style={styles.videoContainer}>
        <Video
          source={require('../../assets/videos/splash-home.mp4')}
          style={styles.backgroundVideo}
          resizeMode={ResizeMode.COVER}
          shouldPlay={true}
          isLooping={true}
          isMuted={true}
          onPlaybackStatusUpdate={handleVideoEnd}
        />
        {/* Pas d'overlay pour garder la vidéo claire */}
      </View>

      {/* Contenu principal */}
      <View style={styles.content}>
        {/* Texte supprimé - seulement les points de suspension */}
        
        {/* Indicateur de chargement avec points de suspension */}
        <View style={styles.loadingContainer}>
          {/* Points de suspension animés */}
          <View style={styles.suspensionContainer}>
            <Animated.View
              style={[
                styles.suspensionDot,
                {
                  opacity: progressAnim.interpolate({
                    inputRange: [0, 0.33, 0.66, 1],
                    outputRange: [0.3, 1, 0.3, 0.3],
                  }),
                },
              ]}
            >
              <Text style={styles.suspensionText}>.</Text>
            </Animated.View>
            <Animated.View
              style={[
                styles.suspensionDot,
                {
                  opacity: progressAnim.interpolate({
                    inputRange: [0, 0.33, 0.66, 1],
                    outputRange: [0.3, 0.3, 1, 0.3],
                  }),
                },
              ]}
            >
              <Text style={styles.suspensionText}>.</Text>
            </Animated.View>
            <Animated.View
              style={[
                styles.suspensionDot,
                {
                  opacity: progressAnim.interpolate({
                    inputRange: [0, 0.33, 0.66, 1],
                    outputRange: [0.3, 0.3, 0.3, 1],
                  }),
                },
              ]}
            >
              <Text style={styles.suspensionText}>.</Text>
            </Animated.View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  videoContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  backgroundVideo: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  content: {
    flex: 1,
    justifyContent: 'center', // Changé de 'flex-end' à 'center' car plus de texte
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingBottom: 100,
  },
  loadingContainer: {
    alignItems: 'center',
    width: '100%',
  },
  suspensionContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  suspensionDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#64B5F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  suspensionText: {
    fontSize: 20,
    color: '#64B5F6',
    fontWeight: '300',
    fontStyle: 'italic',
    fontFamily: 'Caviar Dreams',
    textShadowColor: 'rgba(100, 181, 246, 0.8)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
});
