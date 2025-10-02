import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

export default function B3() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const loadCount = async () => {
      try {
        const storedValue = await AsyncStorage.getItem('counter');
        if (storedValue !== null) {
          setCount(Number(storedValue));
        }
      } catch (error) {
        console.log('Lỗi khi lấy giá trị counter:', error);
      }
    };

    loadCount();
  }, []);

  const updateCount = async (newValue: number) => {
    try {
      setCount(newValue);
      await AsyncStorage.setItem('counter', newValue.toString());
    } catch (error) {
      console.log('Lỗi khi lưu counter:', error);
    }
  };

  return (
    <View className="flex items-center justify-center">
      <Text className="text-5xl font-bold mb-6">{count}</Text>
      <View className="flex-row space-x-5">
        <Pressable
          onPress={() => updateCount(count + 1)}
          className="bg-green-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-semibold text-lg">Tăng</Text>
        </Pressable>

        <Pressable
          onPress={() => updateCount(count - 1)}
          className="bg-red-500 px-6 py-3 rounded-lg"
        >
          <Text className="text-white font-semibold text-lg">Giảm</Text>
        </Pressable>
      </View>
    </View>
  );
}
