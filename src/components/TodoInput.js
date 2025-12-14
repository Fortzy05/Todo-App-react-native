import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import { COLORS, SIZES, SHADOWS } from '../constants/theme';
import { MaterialIcons } from '@expo/vector-icons';

const TodoInput = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleAdd = () => {
    if (text.trim().length > 0) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Add a new task..."
        placeholderTextColor={COLORS.gray}
        value={text}
        onChangeText={setText}
      />
      <TouchableOpacity onPress={handleAdd} style={styles.button}>
        <MaterialIcons name="add" size={24} color={COLORS.onPrimary} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: SIZES.padding,
    paddingVertical: 15, // Slightly increased for touch target
    backgroundColor: COLORS.surface, // Distinct background for input area
    borderTopWidth: 1,
    borderTopColor: COLORS.darkGray,
    paddingBottom: Platform.OS === 'ios' ? 20 : 15, // Adjust for bottom area
  },
  input: {
    flex: 1,
    height: 50,
    backgroundColor: COLORS.background, // Contrast against surface
    borderRadius: SIZES.radius,
    paddingHorizontal: 20,
    color: COLORS.onSurface,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.darkGray,
  },
  button: {
    width: 50,
    height: 50,
    backgroundColor: COLORS.primary,
    borderRadius: SIZES.radius,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOWS.medium,
  },
});

export default TodoInput;
