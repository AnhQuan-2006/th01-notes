
import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  SafeAreaView,
  ScrollView
} from 'react-native';

export default function NoteDetailScreen({
  note,
  onBack,
  onEdit,
  onDelete
}) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Text style={styles.backText}>
            ← Quay lại
          </Text>
        </Pressable>

        <Text style={styles.headerTitle}>
          Chi tiết ghi chú
        </Text>
      </View>

      <ScrollView style={styles.content}>
        <Text style={styles.title}>
          {note.title}
        </Text>

        <View style={styles.divider} />

        <Text style={styles.contentText}>
          {note.content}
        </Text>
      </ScrollView>

      <View style={styles.actions}>
        <Pressable
          style={styles.editButton}
          onPress={onEdit}
        >
          <Text style={styles.buttonText}>
            Sửa ghi chú
          </Text>
        </Pressable>

        <Pressable
          style={styles.deleteButton}
          onPress={onDelete}
        >
          <Text style={styles.buttonText}>
            Xóa ghi chú
          </Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF'
  },

  header: {
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#DDDDDD'
  },

  backText: {
    fontSize: 15,
    color: '#2563EB',
    marginBottom: 12
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222'
  },

  content: {
    flex: 1,
    padding: 20
  },

  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 15
  },

  divider: {
    height: 1,
    backgroundColor: '#DDDDDD',
    marginBottom: 15
  },

  contentText: {
    fontSize: 16,
    lineHeight: 25,
    color: '#444444'
  },

  actions: {
    flexDirection: 'row',
    padding: 16,
    gap: 10
  },

  editButton: {
    flex: 1,
    backgroundColor: '#2563EB',
    padding: 13,
    alignItems: 'center',
    borderRadius: 6
  },

  deleteButton: {
    flex: 1,
    backgroundColor: '#DC2626',
    padding: 13,
    alignItems: 'center',
    borderRadius: 6
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
