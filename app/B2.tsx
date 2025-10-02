import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Switch, Text, View } from 'react-native';

export default function B2() {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    const loadTheme = async () => {
      try {
        const storedValue = await AsyncStorage.getItem('darkMode');
        if (storedValue !== null) {
          setIsDarkMode(JSON.parse(storedValue));
        }
      } catch (error) {
        console.log('Lỗi khi lấy trạng thái dark mode:', error);
      }
    };

    loadTheme();
  }, []);

  const toggleSwitch = async (value: boolean) => {
    try {
      setIsDarkMode(value);
      await AsyncStorage.setItem('darkMode', JSON.stringify(value));
    } catch (error) {
      console.log('Lỗi khi lưu dark mode:', error);
    }
  };

  return (
    <View
      className={`flex items-center justify-center ${
        isDarkMode ? 'bg-neutral-900' : 'bg-white'
      }`}
    >
      <Text
        className={`text-lg mb-3 font-semibold ${
          isDarkMode ? 'text-white' : 'text-black'
        }`}
      >
        Chế độ ban đêm
      </Text>
      <Switch value={isDarkMode} onValueChange={toggleSwitch} />
    </View>
  );
}
