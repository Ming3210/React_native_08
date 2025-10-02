import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, Text, TextInput, View } from 'react-native';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Ex05() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [text, setText] = useState('');

  useEffect(() => {
    const loadTodos = async () => {
      try {
        const storedTodos = await AsyncStorage.getItem('todos');
        if (storedTodos) {
          setTodos(JSON.parse(storedTodos));
        }
      } catch (error) {
        console.log('Lỗi khi load todos:', error);
      }
    };

    loadTodos();
  }, []);

  useEffect(() => {
    const saveTodos = async () => {
      try {
        await AsyncStorage.setItem('todos', JSON.stringify(todos));
      } catch (error) {
        console.log('Lỗi khi lưu todos:', error);
      }
    };

    saveTodos();
  }, [todos]);

  const addTodo = () => {
    if (text.trim() === '') return;
    const newTodo: Todo = {
      id: Date.now(),
      text: text,
      completed: false,
    };
    setTodos([...todos, newTodo]);
    setText('');
  };

  const removeTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <View className="flex p-5 mt-10">
      <Text className="text-2xl font-bold mb-4 text-center">To-Do List</Text>

      <View className="flex-row mb-4 space-x-2">
        <TextInput
          className="flex-1 border border-gray-300 rounded px-3 py-2"
          placeholder="Nhập công việc..."
          value={text}
          onChangeText={setText}
        />
        <Pressable
          onPress={addTodo}
          className="bg-blue-500 px-4 py-2 rounded-lg"
        >
          <Text className="text-white font-semibold">Thêm</Text>
        </Pressable>
      </View>

      <FlatList
        data={todos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View className="flex-row justify-between items-center border-b border-gray-200 py-3">
            <Text className="text-base">{item.text}</Text>
            <Pressable
              onPress={() => removeTodo(item.id)}
              className="bg-red-500 px-3 py-1 rounded"
            >
              <Text className="text-white font-bold">Xóa</Text>
            </Pressable>
          </View>
        )}
      />
    </View>
  );
}
