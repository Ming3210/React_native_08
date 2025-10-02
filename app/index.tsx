import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import B8 from './B8';

const KEY_USERNAME = 'USER_NAME';
const KEY_USER = 'USER';
export default function index() {
  // const [data, setData] = useState('');
  // const saveData = async (key: string, value: string) => {
  //   try {
  //     await AsyncStorage.setItem(key, value);
  //     Alert.alert('Thanh cong', 'Luu thanh cong');
  //   } catch (error: unknown) {
  //     Alert.alert('Canh bao', 'Luu that bai');
  //   }
  // };
  // const saveObjectData = async (
  //   key: string,
  //   value: { id: number; name: string; age: number }
  // ) => {
  //   try {
  //     const convertData = await AsyncStorage.setItem(
  //       key,
  //       JSON.stringify(value)
  //     );
  //     Alert.alert('Thanh cong', 'Luu thanh cong');
  //   } catch (error: unknown) {
  //     Alert.alert('Canh bao', 'Luu that bai');
  //   }
  // };

  // const readData = async (key: string) => {
  //   try {
  //     const value = await AsyncStorage.getItem(KEY_USERNAME);
  //     if (value !== null) {
  //       setData(value);
  //     } else {
  //       Alert.alert('Canh bao', `Trong store ko co key ${KEY_USERNAME}`);
  //     }
  //   } catch (error) {
  //     Alert.alert('Canh bao', 'Doc that bai');
  //   }
  // };

  // const readObjData = async (key: string) => {
  //   try {
  //     const value = await AsyncStorage.getItem(KEY_USER);
  //     console.log(value);

  //     if (value !== null) {
  //       const parsedValue = JSON.parse(value);
  //     } else {
  //       Alert.alert('Canh bao', `Trong store ko co key ${KEY_USER}`);
  //     }
  //   } catch (error) {
  //     Alert.alert('Canh bao', 'Doc that bai');
  //   }
  // };

  return (
    <SafeAreaView>
      {/* <Text>HomePage</Text>
      <TouchableOpacity
        onPress={() =>
          saveObjectData(KEY_USER, { id: 1, name: 'Nguyen Van A', age: 20 })
        }
        className="bg-red-500 p-2 m-2 rounded-lg"
      >
        <Text>Save</Text>
      </TouchableOpacity>
      <TouchableOpacity
        onPress={() => readObjData(KEY_USER)}
        className="bg-red-500 p-2 m-2 rounded-lg"
      >
        <Text>Read</Text>
      </TouchableOpacity>
      <View>
        <Text></Text>
      </View> */}
      <View>
        {/* <B1></B1>
        <B2></B2>
        <B3></B3>
        <B4></B4>
        <B5></B5> */}
        {/* <B6></B6> */}
        {/* <B7></B7>
         */}
        <B8></B8>
      </View>
    </SafeAreaView>
  );
}
