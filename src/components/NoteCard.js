
import React from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet
} from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable
      style={styles.card}
      onPress={onPress}
    >
      <Text style={styles.title}>
        {note.title}
      </Text>

      <Text
        style={styles.content}
        numberOfLines={2}
      >
        {note.content}
      </Text>

      <Text style={styles.more}>
        Xem chi tiết →
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#DDDDDD'
  },

  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
    marginBottom: 8
  },

  content: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 21
  },

  more: {
    color: '#2563EB',
    marginTop: 10,
    fontSize: 13
  }
});
