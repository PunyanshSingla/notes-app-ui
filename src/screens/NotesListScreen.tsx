import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  useColorScheme,
  useWindowDimensions,
  SafeAreaView,
  StatusBar,
  Pressable,
} from 'react-native';
import { Colors, Spacing } from '../constants/theme';
import { MOCK_NOTES } from '../constants/mockData';
import { NoteCard } from '../components/NoteCard';
import { SearchBar } from '../components/SearchBar';
import { ThemeToggle } from '../components/ThemeToggle';

interface NotesListScreenProps {
  onNotePress: (noteId: string) => void;
}

export const NotesListScreen: React.FC<NotesListScreenProps> = ({ onNotePress }) => {
  const systemColorScheme = useColorScheme();
  const [isDarkMode, setIsDarkMode] = useState(systemColorScheme === 'dark');
  const [searchQuery, setSearchQuery] = useState('');
  const { width } = useWindowDimensions();

  const theme = isDarkMode ? Colors.dark : Colors.light;

  const filteredNotes = useMemo(() => {
    return MOCK_NOTES.filter(
      (note) =>
        note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        note.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.topBar}>
        <Text style={[styles.title, { color: theme.text }]}>My Notes</Text>
        <ThemeToggle isDarkMode={isDarkMode} onToggle={setIsDarkMode} />
      </View>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <SafeAreaView style={styles.safeArea}>
        <FlatList
          data={filteredNotes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard note={item} onPress={() => onNotePress(item.id)} width={width} />
          )}
          numColumns={2}
          columnWrapperStyle={styles.columnWrapper}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </SafeAreaView>

      <Pressable
        style={({ pressed }) => [
          styles.fab,
          { backgroundColor: theme.accent },
          pressed && { transform: [{ scale: 0.92 }], opacity: 0.9 },
        ]}
        onPress={() => onNotePress('new')}
      >
        <Text style={styles.fabIcon}>+</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 100,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  header: {
    paddingTop: 32,
    marginBottom: 8,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 34,
    fontWeight: '800',
    letterSpacing: -1,
  },
  fab: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  fabIcon: {
    color: '#FFF',
    fontSize: 32,
    fontWeight: '300',
  },
});
