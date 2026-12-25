
import React, { useState } from 'react';

import {
  StatusBar,
  Alert,
  Platform
} from 'react-native';

import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

export default function App() {

  // Danh sách ghi chú
  const [notes, setNotes] = useState([
    {
      id: '1',
      title: 'Học React Native',
      content: 'Ôn tập các component View, Text, TextInput và FlatList.'
    },
    {
      id: '2',
      title: 'Bài tập cuối môn',
      content: 'Hoàn thành ba bài thực hành React Native.'
    }
  ]);

  // Quản lý màn hình
  const [currentScreen, setCurrentScreen] = useState('list');

  // Ghi chú đang được chọn
  const [selectedNote, setSelectedNote] = useState(null);

  // Mở chi tiết ghi chú
  const handleViewNote = (note) => {
    setSelectedNote(note);
    setCurrentScreen('detail');
  };

  // Mở màn hình thêm ghi chú
  const handleAddNote = () => {
    setSelectedNote(null);
    setCurrentScreen('form');
  };

  // Mở màn hình sửa ghi chú
  const handleEditNote = (note) => {
    setSelectedNote(note);
    setCurrentScreen('form');
  };

  // Lưu ghi chú
  const handleSaveNote = (noteData) => {

    if (!noteData.title.trim() || !noteData.content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập đầy đủ thông tin!');
      return;
    }

    if (selectedNote) {

      // Cập nhật ghi chú
      setNotes(prevNotes =>
        prevNotes.map(note =>
          note.id === selectedNote.id
            ? {
                ...note,
                title: noteData.title,
                content: noteData.content
              }
            : note
        )
      );

    } else {

      // Thêm ghi chú mới
      const newNote = {
        id: Date.now().toString(),
        title: noteData.title,
        content: noteData.content
      };

      setNotes(prevNotes => [newNote, ...prevNotes]);
    }

    setSelectedNote(null);
    setCurrentScreen('list');
  };

  // Xóa ghi chú
  const handleDeleteNote = (id) => {

    const deleteNote = () => {

      setNotes(prevNotes =>
        prevNotes.filter(note => note.id !== id)
      );

      setSelectedNote(null);
      setCurrentScreen('list');
    };

    // Chạy trên trình duyệt web
    if (Platform.OS === 'web') {

      const confirmed = window.confirm(
        'Bạn có chắc chắn muốn xóa ghi chú này không?'
      );

      if (confirmed) {
        deleteNote();
      }

      return;
    }

    // Chạy trên điện thoại
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc chắn muốn xóa ghi chú này không?',
      [
        {
          text: 'Hủy',
          style: 'cancel'
        },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: deleteNote
        }
      ]
    );
  };

  return (
    <>
      <StatusBar
        backgroundColor="#FFFFFF"
        barStyle="dark-content"
      />

      {/* Màn hình danh sách */}
      {currentScreen === 'list' && (
        <NotesListScreen
          notes={notes}
          onAdd={handleAddNote}
          onSelect={handleViewNote}
        />
      )}

      {/* Màn hình chi tiết */}
      {currentScreen === 'detail' && selectedNote && (
        <NoteDetailScreen
          note={selectedNote}
          onBack={() => setCurrentScreen('list')}
          onEdit={() => handleEditNote(selectedNote)}
          onDelete={() => handleDeleteNote(selectedNote.id)}
        />
      )}

      {/* Màn hình thêm và sửa */}
      {currentScreen === 'form' && (
        <NoteFormScreen
          note={selectedNote}
          onSave={handleSaveNote}
          onCancel={() => {
            if (selectedNote) {
              setCurrentScreen('detail');
            } else {
              setCurrentScreen('list');
            }
          }}
        />
      )}
    </>
  );
}
