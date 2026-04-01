import { useRouter } from "expo-router";
import "../global.css";
import {
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  StatusBar,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../assets/images/dinetimelogo.png";
import frame from "../assets/images/Frame.png";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function app() {
  const router = useRouter();
  const handleGuest = async () => {
    await AsyncStorage.setItem("isGuest", "true");
    router.push("/home");
  };

  return (
    <SafeAreaView className={`bg-[#2b2b2b]`}>
      <StatusBar barStyle={"light-content"} backgroundColor={"green"} />
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={logo} style={{ width: 300, height: 300 }} />
          <View className="w-3/4">
            <TouchableOpacity
              onPress={() => router.push("/signup")}
              className="p-2 m-2 bg-[#f49b33] text-black rounded-lg"
            >
              <Text className="text-lg font-semibold text-center">Sign Up</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handleGuest}
              className="p-2 m-2 bg-[#2b2b2b] border border-[#f49b33]  rounded-lg"
            >
              <Text className="text-lg font-semibold text-center text-white">
                Guest User
              </Text>
            </TouchableOpacity>
          </View>
          <View>
            <Text className=" text-center text-base font-semibold my-4 text-white">
              <View className="border-b-2  border-[#f49b33] p-2 mb-1 w-24" />
              or <View className="border-b-2  border-[#f49b33] p-2 mb-1 w-24" />
            </Text>
            <TouchableOpacity
              className="flex flex-row justify-center items-center"
              onPress={() => router.push("/signin")}
            >
              <Text className="text-white">Already a User? </Text>
              <Text className="text-base font-semibold text-center text-[#f49b33]">
                Sign In
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        <View className="flex-1">
          <Image
            source={frame}
            className="w-full h-full"
            resizeMode="contain"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
