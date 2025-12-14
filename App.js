import React from 'react';
import { StyleSheet, View, FlatList, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from './src/constants/theme';
import Header from './src/components/Header';
import TodoItem from './src/components/TodoItem';
import TodoInput from './src/components/TodoInput';
import useTodoStore from './src/stores/useTodoStore';

export default function App() {
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodoStore();

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
        <StatusBar barStyle="light-content" backgroundColor={COLORS.background} />
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <Header />
           <View style={styles.content}>
            <FlatList
              data={todos}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TodoItem 
                  item={item} 
                  onToggle={toggleTodo} 
                  onDelete={deleteTodo} 
                />
              )}
              contentContainerStyle={{ paddingBottom: 20 }}
              showsVerticalScrollIndicator={false}
            />
          </View>
          <TodoInput onAdd={addTodo} />
        </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  keyboardView: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
});
