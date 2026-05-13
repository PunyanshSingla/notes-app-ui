import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Pressable,
  useColorScheme,
  useWindowDimensions,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import { Colors, Spacing } from '../constants/theme';

interface NoteEditorScreenProps {
  noteId?: string;
  onBack: () => void;
  onSave: () => void;
}

export const NoteEditorScreen: React.FC<NoteEditorScreenProps> = ({ onBack, onSave }) => {
  const colorScheme = useColorScheme() ?? 'light';
  const theme = Colors[colorScheme];
  const { width, height } = useWindowDimensions();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  const headerHeight = height * 0.22;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={require('../../assets/header-bg.png')}
        style={[styles.header, { height: headerHeight }]}
        resizeMode="cover"
      >
        <View style={styles.overlay} />
        <SafeAreaView style={styles.headerSafe}>
          <View style={styles.headerContent}>
            <Pressable
              onPress={onBack}
              style={({ pressed }) => [
                styles.backButton,
                pressed && { opacity: 0.7, transform: [{ scale: 0.95 }] },
              ]}
            >
              <View style={[styles.backIcon, { borderColor: '#FFF' }]}>
                <View style={[styles.backArrow, { borderLeftColor: '#FFF', borderBottomColor: '#FFF' }]} />
              </View>
              <Text style={styles.backText}>Back</Text>
            </Pressable>
            
            <Pressable
              onPress={onSave}
              style={({ pressed }) => [
                styles.saveBtn,
                { backgroundColor: theme.accent },
                pressed && { opacity: 0.8, transform: [{ scale: 0.95 }] },
              ]}
            >
              <Text style={styles.saveBtnText}>Save</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </ImageBackground>

      <View style={[styles.editorBody, { backgroundColor: theme.background }]}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.keyboardView}
        >
          <ScrollView 
            contentContainerStyle={styles.scrollContent} 
            bounces={true}
            showsVerticalScrollIndicator={false}
          >
            <TextInput
              style={StyleSheet.flatten([styles.titleInput, { color: theme.text }])}
              placeholder="Title"
              placeholderTextColor={theme.textSecondary + '66'}
              value={title}
              onChangeText={setTitle}
              maxLength={100}
              selectionColor={theme.accent}
            />
            <View style={[styles.divider, { backgroundColor: theme.border }]} />
            <TextInput
              style={[styles.contentInput, { color: theme.text, minHeight: height * 0.5 }]}
              placeholder="Start typing..."
              placeholderTextColor={theme.textSecondary + '66'}
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
              selectionColor={theme.accent}
            />
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: '100%',
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.2)',
  },
  headerSafe: {
    flex: 1,
  },
  headerContent: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 4,
  },
  backIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    borderWidth: 1.5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  backArrow: {
    width: 8,
    height: 8,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    transform: [{ rotate: '45deg' }],
    marginLeft: 3,
  },
  backText: {
    color: '#FFF',
    fontSize: 17,
    fontWeight: '600',
    letterSpacing: -0.3,
  },
  saveBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '700',
  },
  editorBody: {
    flex: 1,
    marginTop: -30,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    overflow: 'hidden',
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 32,
  },
  titleInput: {
    fontSize: 32,
    fontWeight: '800',
    marginBottom: 16,
    letterSpacing: -1,
  },
  divider: {
    height: 1,
    width: 40,
    marginBottom: 24,
    opacity: 0.2,
  },
  contentInput: {
    fontSize: 18,
    lineHeight: 28,
    fontWeight: '400',
    letterSpacing: -0.2,
  },
});
