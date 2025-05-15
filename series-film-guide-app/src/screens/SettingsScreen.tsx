import { StyleSheet, Text, View } from "react-native";
import React from "react";
import CustomButton from "../components/CustomButton";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/fireBaseConfig";

const SettingsScreen = () => {
  return (
    <View>
      
      <CustomButton
        title="Log out"
        onPress={() => {
          signOut(auth);
        }}
      />
    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({});
