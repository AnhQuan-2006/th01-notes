
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  SafeAreaView,
  Alert
} from 'react-native';

export default function NoteFormScreen({
  note,
  onSave,
  onCancel
}) {
  const [title, setTitle] = useState(
    note ? note.title : ''
  );

  const [content, setContent] = useState(
    note ? note.content : ''
  );

  const handleSave = () => {
    if (!title.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tiêu đề ghi chú.'
      );
      return;
    }

    if (!content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập nội dung ghi chú.'
      );
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim()
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onCancel}>
          <Text style={styles.backText}>
            ← Quay lại
          </Text>
        </Pressable>

        <Text style={styles.headerTitle}>
          {note ? 'Sửa ghi chú' : 'Thêm ghi chú'}
        </Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>
          Tiêu đề
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú"
          value={title}
          onChangeText={setTitle}
          maxLength={100}
        />

        <Text style={styles.label}>
          Nội dung
        </Text>

        <TextInput
          style={[styles.input, styles.contentInput]}
          placeholder="Nhập nội dung ghi chú"
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
          maxLength={2000}
        />

        <Pressable
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            Lưu ghi chú
          </Text>
        </Pressable>

        <Pressable
          style={styles.cancelButton}
          onPress={onCancel}
        >
          <Text style={styles.cancelText}>
            Hủy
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
    color: '#2563EB',
    fontSize: 15,
    marginBottom: 12
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#222222'
  },

  form: {
    padding: 18
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
    marginTop: 12
  },

  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 6,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#FFFFFF'
  },

  contentInput: {
    height: 180
  },

  saveButton: {
    backgroundColor: '#2563EB',
    padding: 14,
    borderRadius: 6,
    alignItems: 'center',
    marginTop: 22
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16
  },

  cancelButton: {
    padding: 13,
    alignItems: 'center',
    marginTop: 8
  },

  cancelText: {
    color: '#555555',
    fontSize: 15
  }
});
