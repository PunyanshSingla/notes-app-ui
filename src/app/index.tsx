import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { NotesListScreen } from '../screens/NotesListScreen';
import { NoteEditorScreen } from '../screens/NoteEditorScreen';

export default function HomeScreen() {
  const [currentView, setCurrentView] = useState<'list' | 'editor'>('list');
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);

  const handleNotePress = (id: string) => {
    setSelectedNoteId(id);
    setCurrentView('editor');
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedNoteId(null);
  };

  const handleSave = () => {
    // In a real app, we would save here
    setCurrentView('list');
    setSelectedNoteId(null);
  };

  return (
    <View style={styles.container}>
      {currentView === 'list' ? (
        <NotesListScreen onNotePress={handleNotePress} />
      ) : (
        <NoteEditorScreen
          noteId={selectedNoteId || undefined}
          onBack={handleBack}
          onSave={handleSave}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
