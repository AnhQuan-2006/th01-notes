
import React from 'react';

import {
  View,
  Text,
  FlatList,
  Pressable,
  StyleSheet,
  SafeAreaView
} from 'react-native';

import NoteCard from '../components/NoteCard';

export default function NotesListScreen({
  notes,
  onAdd,
  onSelect
}) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          Ghi chú của tôi
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>
          Danh sách ghi chú
        </Text>

        <FlatList
          data={notes}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NoteCard
              note={item}
              onPress={() => onSelect(item)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.empty}>
              Chưa có ghi chú nào.
            </Text>
          }
          contentContainerStyle={
            notes.length === 0
              ? styles.emptyContainer
              : styles.list
          }
        />

        <Pressable
          style={styles.addButton}
          onPress={onAdd}
        >
          <Text style={styles.addButtonText}>
            + Thêm ghi chú
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5'
  },

  header: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD'
  },

  headerTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#222222'
  },

  content: {
    flex: 1,
    padding: 16
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333333'
  },

  list: {
    paddingBottom: 10
  },

  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center'
  },

  empty: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 15
  },

  addButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    alignItems: 'center',
    borderRadius: 6,
    marginTop: 10
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold'
  }
});
