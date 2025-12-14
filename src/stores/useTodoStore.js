import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';

const useTodoStore = create(
  persist(
    (set, get) => ({
      todos: [],
      addTodo: (text) => {
        const newTodo = {
          id: uuidv4(), // We might need a uuid polyfill or just use Date.now() for simplicity if uuid fails
          text,
          completed: false,
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          todos: [newTodo, ...state.todos],
        }));
      },
      toggleTodo: (id) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, completed: !todo.completed } : todo
          ),
        }));
      },
      deleteTodo: (id) => {
        set((state) => ({
          todos: state.todos.filter((todo) => todo.id !== id),
        }));
      },
      updateTodo: (id, newText) => {
        set((state) => ({
          todos: state.todos.map((todo) =>
            todo.id === id ? { ...todo, text: newText } : todo
          ),
        }));
      },
    }),
    {
      name: 'todo-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

export default useTodoStore;
