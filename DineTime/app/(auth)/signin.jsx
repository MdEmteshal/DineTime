import React from "react";
import {
  Text,
  TouchableOpacity,
  View,
  ScrollView,
  Image,
  StatusBar,
  TextInput,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import logo from "../../assets/images/dinetimelogo.png";
import frame from "../../assets/images/Frame.png";
import { useRouter } from "expo-router";
import { Formik } from "formik";
import validationSchema from "../utils/authSchema";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";
export default function Signin() {
  const router = useRouter();
  const auth = getAuth();
  const db = getFirestore();

  const handleGuest = async () => {
    await AsyncStorage.setItem("isGuest", "true");
    router.push("/home");
  };

  const handleSignin = async (values) => {
    try {
      const userCredentials = await signInWithEmailAndPassword(
        auth,
        values.email,
        values.password,
      );
      const user = userCredentials.user;

      const userDoc = await getDoc(doc(db, "users", user.uid));
      if (userDoc.exists()) {
        console.log("User data:", userDoc.data());
        await AsyncStorage.setItem("userEmail", values.email);
        await AsyncStorage.setItem("isGuest", "false");
        router.push("/home");
      } else {
        console.log("No such Doc");
      }
    } catch (error) {
      console.log(error);

      if (error.code === "auth/invalid-credential") {
        Alert.alert(
          "Signin Failed!",
          "Incorrect credentials. Please try again.",
          [{ text: "OK" }],
        );
      } else {
        Alert.alert(
          "Sign in Error",
          "An unexpected error occurred. Please try again later.",
          [{ text: "OK" }],
        );
      }
    }
  };
  return (
    <SafeAreaView className={`bg-[#2b2b2b]`}>
      <StatusBar barStyle={"light-content"} backgroundColor={"green"} />
      <ScrollView contentContainerStyle={{ height: "100%" }}>
        <View className="m-2 flex justify-center items-center">
          <Image source={logo} style={{ width: 200, height: 200 }} />
          <Text className="text-xl font-bold text-white mb-4">
            Welcome Back!
          </Text>

          <View className="w-5/6">
            <Formik
              initialValues={{ email: "", password: "" }}
              validationSchema={validationSchema}
              onSubmit={handleSignin}
            >
              {({
                handleChange,
                handleBlur,
                handleSubmit,
                values,
                errors,
                touched,
              }) => (
                <View>
                  <Text className="text-white mb-1">Email</Text>
                  <View className="flex flex-row items-center bg-[#2b2b2b] border border-[#f49b33] rounded-lg mb-4">
                    <TextInput
                      placeholder="Enter your email"
                      placeholderTextColor="#888"
                      className="text-white p-2"
                      onChangeText={handleChange("email")}
                      onBlur={handleBlur("email")}
                      value={values.email}
                      keyboardType="email-address"
                    />
                    {touched.email && errors.email && (
                      <Text className="text-red-500 text-sm ml-2">
                        {errors.email}
                      </Text>
                    )}
                  </View>
                  <Text className="text-white mb-1">Password</Text>
                  <View className="flex flex-row items-center bg-[#2b2b2b] border border-[#f49b33] rounded-lg mb-4">
                    <TextInput
                      placeholder="Enter your password"
                      placeholderTextColor="#888"
                      className="text-white p-2"
                      onChangeText={handleChange("password")}
                      onBlur={handleBlur("password")}
                      value={values.password}
                      secureTextEntry
                    />
                    {touched.password && errors.password && (
                      <Text className="text-red-500 text-sm ml-2">
                        {errors.password}
                      </Text>
                    )}
                  </View>
                  <TouchableOpacity
                    onPress={handleSubmit}
                    className="p-2 m-2 bg-[#f49b33] text-black rounded-lg"
                  >
                    <Text className="text-lg font-semibold text-center">
                      Sign In
                    </Text>
                  </TouchableOpacity>
                </View>
              )}
            </Formik>
          </View>

          <View className="w-3/4"></View>
          <View>
            <Text className=" text-center text-base font-semibold my-4 text-white">
              <View className="border-b-2  border-[#f49b33] p-2 mb-1 w-24" />
              or <View className="border-b-2  border-[#f49b33] p-2 mb-1 w-24" />
            </Text>
            <TouchableOpacity
              className="flex flex-row justify-center items-center"
              onPress={() => router.push("/signup")}
            >
              <Text className="text-white">New a User? </Text>
              <Text className="text-base font-semibold text-center text-[#f49b33]">
                Sign Up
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
