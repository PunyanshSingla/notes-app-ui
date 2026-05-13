import React from 'react';
import { View, Text, StyleSheet, Pressable, useColorScheme, Platform } from 'react-native';
import { Colors, Spacing } from '../constants/theme';
import { Note } from '../constants/mockData';

interface NoteCardProps {
  note: Note;
  onPress: () => void;
  width: number;
}

export const NoteCard: React.FC<NoteCardProps> = ({ note, onPress, width }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];

  // Grid item width (subtracting gaps and margins)
  const cardWidth = (width - 24 * 3) / 2;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { 
          backgroundColor: theme.backgroundElement,
          width: cardWidth,
          borderColor: theme.border + '33', // Subtle border
        },
        pressed && { transform: [{ scale: 0.96 }] },
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.categoryTag, { backgroundColor: theme.accent + '22' }]}>
          <Text style={[styles.tagText, { color: theme.accent }]}>Draft</Text>
        </View>
      </View>
      
      <Text style={[styles.title, { color: theme.text }]} numberOfLines={2}>
        {note.title}
      </Text>
      
      <Text style={[styles.preview, { color: theme.textSecondary }]} numberOfLines={3}>
        {note.content}
      </Text>

      <View style={styles.cardFooter}>
        <Text style={[styles.timestamp, { color: theme.textSecondary }]}>
          {note.timestamp}
        </Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: 20,
    borderRadius: 28,
    marginBottom: 16,
    borderWidth: 1,
    justifyContent: 'space-between',
    // Glassmorphism-lite shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.06,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    marginBottom: 12,
  },
  categoryTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  tagText: {
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 18,
    fontWeight: '800',
    lineHeight: 22,
    marginBottom: 8,
    letterSpacing: -0.5,
  },
  preview: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400',
    opacity: 0.7,
  },
  cardFooter: {
    marginTop: 16,
    borderTopWidth: 0.5,
    borderTopColor: 'rgba(0,0,0,0.05)',
    paddingTop: 12,
  },
  timestamp: {
    fontSize: 10,
    fontWeight: '600',
    opacity: 0.5,
  },
});
