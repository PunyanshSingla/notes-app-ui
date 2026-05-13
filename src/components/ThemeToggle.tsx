import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Colors } from '../constants/theme';

interface ThemeToggleProps {
  isDarkMode: boolean;
  onToggle: (value: boolean) => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDarkMode, onToggle }) => {
  const theme = isDarkMode ? Colors.dark : Colors.light;

  return (
    <Pressable
      onPress={() => onToggle(!isDarkMode)}
      style={({ pressed }) => [
        styles.squircle,
        { 
          backgroundColor: theme.backgroundElement,
        },
        pressed && { transform: [{ scale: 0.92 }], opacity: 0.8 },
      ]}
    >
      <View style={styles.iconWrapper}>
        <Text style={styles.iconText}>{isDarkMode ? '🌙' : '☀️'}</Text>
      </View>
      {/* Subtle accent ring */}
      <View style={[styles.ring, { borderColor: theme.accent, opacity: 0.2 }]} />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  squircle: {
    width: 48,
    height: 48,
    borderRadius: 16, // Squircle-like radius
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
    // Modern soft depth
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  iconWrapper: {
    zIndex: 2,
  },
  iconText: {
    fontSize: 22,
  },
  ring: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 16,
    borderWidth: 1,
    zIndex: 1,
  },
});
