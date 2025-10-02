import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, Text, View } from 'react-native';

interface CartItem {
  productId: string;
  name: string;
  quantity: number;
}

interface Product {
  productId: string;
  name: string;
}

const products: Product[] = [
  { productId: 'a1', name: 'Laptop' },
  { productId: 'b2', name: 'Điện thoại' },
  { productId: 'c3', name: 'Tai nghe' },
  { productId: 'd4', name: 'Chuột máy tính' },
];

export default function B7() {
  const [cart, setCart] = useState<CartItem[]>([]);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const storedCart = await AsyncStorage.getItem('cart');
        if (storedCart) {
          setCart(JSON.parse(storedCart));
        }
      } catch (error) {
        console.log('Lỗi khi load giỏ hàng:', error);
      }
    };

    loadCart();
  }, []);

  const addToCart = async (product: Product) => {
    try {
      const index = cart.findIndex(
        (item) => item.productId === product.productId
      );

      let updatedCart: CartItem[];

      if (index >= 0) {
        updatedCart = cart.map((item, i) =>
          i === index ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        updatedCart = [...cart, { ...product, quantity: 1 }];
      }

      await AsyncStorage.setItem('cart', JSON.stringify(updatedCart));
      setCart(updatedCart);
    } catch (error) {
      console.log('Lỗi khi thêm sản phẩm vào giỏ:', error);
    }
  };
  return (
    <View className="flex p-5 mt-10">
      <Text className="text-xl font-bold my-4">Danh sách sản phẩm</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.productId}
        renderItem={({ item }) => (
          <View className="flex-row justify-between items-center border-b border-gray-300 py-3">
            <Text className="text-base">{item.name}</Text>
            <Pressable
              onPress={() => addToCart(item)}
              className="bg-blue-500 px-4 py-2 rounded-lg"
            >
              <Text className="text-white font-semibold">Thêm vào giỏ</Text>
            </Pressable>
          </View>
        )}
      />

      <Text className="text-xl font-bold my-4">Giỏ hàng</Text>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.productId}
        renderItem={({ item }) => (
          <Text className="text-base py-2">
            {item.name} - SL: {item.quantity}
          </Text>
        )}
      />
    </View>
  );
}
