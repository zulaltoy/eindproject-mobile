import { StyleSheet, Text, View } from "react-native";
import React from "react";
import CustomButton from "../components/CustomButton";
import { signOut } from "firebase/auth";
import { auth } from "../config/fireBase";
import { useLanguage } from "../context/languageContext";

const SettingsScreen = () => {

  const {language, toggleLanguage} = useLanguage();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>

        {language === 'en' ? 'Settings' : 'Ayarlar'}
      </Text>
      
      <CustomButton
        title={language === 'en' ? 'Change Language' : 'Dili Değiştir'}
        onPress={toggleLanguage}
        
      />
      <CustomButton
        title={language === 'en' ? 'Sign Out' : 'Çıkış Yap'}
        onPress={() => signOut(auth)}
      />

    </View>
  );
};

export default SettingsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "bold",
  },
});
