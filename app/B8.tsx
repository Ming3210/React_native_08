import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

const USER_KEY = 'user_data';

const createV1Data = async () => {
  const v1Data = { name: 'Nguyen Van A' };
  await AsyncStorage.setItem(USER_KEY, JSON.stringify(v1Data));
  console.log('Đã tạo dữ liệu V1');
};

export default function B8() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const migrateData = async () => {
      try {
        const data = await AsyncStorage.getItem(USER_KEY);

        if (data) {
          const parsed = JSON.parse(data);

          if (parsed.version === 2) {
            setUser(parsed);
            return;
          }

          if (parsed.name) {
            // ✅ FIX: Tách đúng - lấy phần cuối làm lastName
            const parts = parsed.name.trim().split(' ');
            const lastName = parts.pop() || '';
            const firstName = parts.join(' ') || 'Guest';

            const newData = {
              user: { firstName, lastName },
              version: 2,
            };

            await AsyncStorage.setItem(USER_KEY, JSON.stringify(newData));
            setUser(newData);
          }
        } else {
          const defaultData = {
            user: { firstName: 'John Doe', lastName: '' },
            version: 2,
          };
          await AsyncStorage.setItem(USER_KEY, JSON.stringify(defaultData));
          setUser(defaultData);
        }
      } catch (error) {
        console.log('Migration error:', error);
      }
    };

    migrateData();
  }, []);

  return (
    <View className="p-5 mt-10">
      <Pressable
        onPress={createV1Data}
        className="bg-blue-600 p-3 mb-3 rounded-lg items-center"
      >
        <Text className="text-white font-semibold">Tạo dữ liệu V1</Text>
      </Pressable>

      <Pressable
        onPress={() => {
          AsyncStorage.clear();
          setUser(null);
        }}
        className="bg-red-600 p-3 mb-3 rounded-lg items-center"
      >
        <Text className="text-white font-semibold">Xóa hết data</Text>
      </Pressable>

      {user ? (
        <Text className="text-lg">
          Xin chào {user.user.firstName} {user.user.lastName} (v{user.version})
        </Text>
      ) : (
        <Text className="text-gray-500 italic">Đang tải dữ liệu...</Text>
      )}
    </View>
  );
}
