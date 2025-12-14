import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS, SIZES } from '../constants/theme';
import { MaterialIcons } from '@expo/vector-icons';

const TodoItem = ({ item, onToggle, onDelete }) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={[styles.checkbox, item.completed && styles.checked]} 
        onPress={() => onToggle(item.id)}
      >
        {item.completed && <MaterialIcons name="check" size={16} color={COLORS.background} />}
      </TouchableOpacity>
      
      <Text style={[styles.text, item.completed && styles.completedText]}>
        {item.text}
      </Text>

      <TouchableOpacity onPress={() => onDelete(item.id)}>
         <MaterialIcons name="delete-outline" size={24} color={COLORS.error} />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: SIZES.padding,
    backgroundColor: COLORS.surface,
    marginBottom: 10,
    borderRadius: SIZES.radius,
    marginHorizontal: SIZES.padding,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  checked: {
    backgroundColor: COLORS.primary,
  },
  text: {
    flex: 1,
    fontSize: SIZES.body,
    color: COLORS.onSurface,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: COLORS.gray,
  },
});

export default TodoItem;
