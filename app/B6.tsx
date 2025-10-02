import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';

type Settings = {
  username: string;
  email: string;
  notificationsEnabled: boolean;
};

const STORAGE_KEY = 'appSettings';

export default function B6() {
  const [settings, setSettings] = useState<Settings>({
    username: 'Guest',
    email: '',
    notificationsEnabled: true,
  });

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const stored = await AsyncStorage.getItem(STORAGE_KEY);
        if (stored) {
          setSettings(JSON.parse(stored));
        }
      } catch (err) {
        console.log('Lỗi khi load settings:', err);
      }
    };
    loadSettings();
  }, []);

  const updateSetting = async (key: keyof Settings, value: any) => {
    try {
      const newSettings = { ...settings, [key]: value };
      setSettings(newSettings);

      await AsyncStorage.mergeItem(
        STORAGE_KEY,
        JSON.stringify({ [key]: value })
      );
    } catch (err) {
      console.log('Lỗi khi lưu settings:', err);
    }
  };

  const resetSettings = async () => {
    const defaultSettings: Settings = {
      username: 'Guest',
      email: '',
      notificationsEnabled: true,
    };
    setSettings(defaultSettings);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(defaultSettings));
  };

  return (
    <View className="flex p-5 mt-10">
      <Text className="text-2xl font-bold mb-6 text-center">Cài đặt</Text>

      <Text className="mb-2 font-semibold">Tên người dùng</Text>
      <TextInput
        className="border border-gray-300 rounded px-3 py-2 mb-4"
        value={settings.username}
        placeholder="Nhập username"
        onChangeText={(val) => updateSetting('username', val)}
      />

      <Text className="mb-2 font-semibold">Email</Text>
      <TextInput
        className="border border-gray-300 rounded px-3 py-2 mb-4"
        value={settings.email}
        placeholder="Nhập email"
        onChangeText={(val) => updateSetting('email', val)}
      />

      <View className="flex-row items-center justify-between mb-6">
        <Text className="font-semibold">Bật thông báo</Text>
        <Switch
          value={settings.notificationsEnabled}
          onValueChange={(val) => updateSetting('notificationsEnabled', val)}
        />
      </View>

      <Pressable
        onPress={resetSettings}
        className="bg-red-500 px-5 py-3 rounded-lg"
      >
        <Text className="text-white font-semibold text-center">
          Đặt lại mặc định
        </Text>
      </Pressable>
    </View>
  );
}
