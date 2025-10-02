import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Pressable, Text, TextInput, View } from 'react-native';

export default function B4() {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');

  useEffect(() => {
    const loadName = async () => {
      try {
        const storedName = await AsyncStorage.getItem('userName');
        if (storedName) {
          setSavedName(storedName);
        }
      } catch (error) {
        console.log('Lỗi khi lấy tên:', error);
      }
    };

    loadName();
  }, []);

  const handleSave = async () => {
    try {
      await AsyncStorage.setItem('userName', name);
      setSavedName(name);
      setName('');
    } catch (error) {
      console.log('Lỗi khi lưu tên:', error);
    }
  };

  const handleForget = async () => {
    try {
      await AsyncStorage.removeItem('userName');
      setSavedName('');
    } catch (error) {
      console.log('Lỗi khi xóa tên:', error);
    }
  };

  return (
    <View className="flex items-center justify-center p-4">
      {savedName ? (
        <>
          <Text className="text-xl font-bold mb-3">
            Chào mừng trở lại, {savedName}!
          </Text>
          <Pressable
            onPress={handleForget}
            className="bg-red-500 px-6 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold text-center">
              Quên tôi
            </Text>
          </Pressable>
        </>
      ) : (
        <>
          <TextInput
            className="border border-gray-300 w-full p-3 mb-3 rounded"
            placeholder="Nhập tên của bạn"
            value={name}
            onChangeText={setName}
          />
          <Pressable
            onPress={handleSave}
            className="bg-blue-500 px-6 py-3 rounded-lg"
          >
            <Text className="text-white font-semibold text-center">Lưu</Text>
          </Pressable>
        </>
      )}
    </View>
  );
}
