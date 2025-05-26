import {
  Alert,
  StyleSheet,
  Text,
  View,
  Image,
  ActivityIndicator,
  TextInput,
} from "react-native";
import React, { useEffect, useMemo, useState } from "react";
import * as MediaLibrary from "expo-media-library";
import * as ImagePicker from "expo-image-picker";
import { Formik, useFormik } from "formik";
import * as Yup from "yup";
import { auth, db } from "../config/fireBase";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import CustomButton from "../components/CustomButton";
import { useLanguage } from "../context/languageContext";

// const validationSchema  = Yup.object().shape({
//  firstName: Yup.string()
//     .min(2, "First name is too short!")
//     .max(50, "First name is too long!")
//     .required("First name is required"),
//   lastName: Yup.string()
//     .min(2, "Last name is too short!")
//     .max(50, "Last name is too long!")
//     .required("Last name is required"),
// });

const ProfileScreen = () => {
  const { language } = useLanguage();

  const [initialValues, setInitialVlues] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });
  const [loading, setLoading] = useState(true);

  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [mediaPermission, requestMediaPermission] =
    MediaLibrary.usePermissions();

  const validationSchema = useMemo(() => {
    return Yup.object().shape({
      firstName: Yup.string()
        .min(2, language === "en" ? "First name is too short!" : "Ad çok kısa!")
        .max(50, language === "en" ? "First name is too long!" : "Ad çok uzun!")
        .required(language === "en" ? "First name is required" : "Ad gerekli"),
      lastName: Yup.string()
        .min(2, language === "en" ? "Last name is too short!" : "Soyad çok kısa!")
        .max(50, language === "en" ? "Last name is too long!" : "Soyad çok uzun!")
        .required(language === "en" ? "Last name is required" : "Soyad gerekli"),
    });
  }, [language]);

  useEffect(() => {
    const fetchUserData = async () => {
      if (!auth.currentUser) return;

      const userDocRef = doc(db, "users", auth.currentUser.uid);
      const userSnap = await getDoc(userDocRef);

      if (userSnap.exists()) {
        const data = userSnap.data() as {
          firstName: string;
          lastName: string;
          email: string;
        };
        setInitialVlues({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          email: auth.currentUser?.email || "",
        });
      } else {
        setInitialVlues({
          firstName: "",
          lastName: "",
          email: auth.currentUser?.email || "",
        });
      }
      setLoading(false);
    };
    fetchUserData();
  }, []);

  useEffect(() => {
    if (!mediaPermission?.granted) {
      requestMediaPermission();
    }
  }, []);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled) {
        const uri = result.assets[0].uri;
        setProfileImage(uri);

        await MediaLibrary.createAssetAsync(uri);

        Alert.alert(
          language === "en" ? "Success" : "Başarılı",
          language === "en" ? "Photo saved!" : "Fotoğraf kaydedildi!"
        );
      }
    } catch (error) {
      Alert.alert(
        language === "en" ? "Error" : "Hata",
        language === "en" ? "Could not pick image" : " Resim secilemedi"
      );
    }
  };

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      firstName: initialValues.firstName,
      lastName: initialValues.lastName,
    },
    validationSchema,
    onSubmit: async (values) => {
      try {
        const userDocRef = doc(db, "users", auth.currentUser!.uid);

        await updateDoc(userDocRef, {
          firstName: values.firstName,
          lastName: values.lastName,
        });
        Alert.alert("Success", "Profile updated successfully");
      } catch (error) {
        Alert.alert("Error", "Update failed: " + error);
      }
    },
  });

  if (loading) {
    return (
      <ActivityIndicator size="large" color="tomato" style={{ flex: 1 }} />
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {language === "en" ? "Profile" : "Profil"}
      </Text>

      {profileImage ? (
        <Image source={{ uri: profileImage }} style={styles.image} />
      ) : (
        <View style={styles.placeholder}>
          <Text>
            {language === "en" ? "No profile photo" : "Profil fotografi yok"}
          </Text>
        </View>
      )}
      <CustomButton
        title={
          language === "en" ? "Pick profile photo" : "Profil fotografi sec"
        }
        onPress={pickImage}
      />

      <Text style={{ alignSelf: "flex-start", marginTop: 20 }}>
        {language === "en" ? "Email (readonly):" : "E-posta (degistirilemez):"}
      </Text>
      <TextInput
        value={initialValues.email}
        editable={false}
        style={[styles.input, { backgroundColor: "#eee" }]}
      />
      <Text style={{ alignSelf: "flex-start" }}>
        {language === "en" ? " First Name:" : " Ad:"}
      </Text>
      <TextInput
        placeholder={language === "en" ? "Enter first name" : "Adinizi girin"}
        value={formik.values.firstName}
        onChangeText={formik.handleChange("firstName")}
        onBlur={formik.handleBlur("firstName")}
        style={styles.input}
      />
      {formik.errors.firstName && (
        <Text style={styles.errorText}>{formik.errors.firstName}</Text>
      )}

      <Text style={{ alignSelf: "flex-start" }}>
        {language === "en" ? " Last Name:" : " Soyad:"}
      </Text>
      <TextInput
        placeholder={language === "en" ? "Enter last name" : "Soyadinizi girin"}
        value={formik.values.lastName}
        onChangeText={formik.handleChange("lastName")}
        onBlur={formik.handleBlur("lastName")}
        style={styles.input}
      />
      {formik.errors.lastName && (
        <Text style={styles.errorText}>{formik.errors.lastName}</Text>
      )}
      <CustomButton
        title={language === "en" ? "Update Profile" : "Profili Güncelle"}
        onPress={formik.handleSubmit as () => void}
        disabled={formik.isSubmitting}
      />
    </View>
  );
};

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  image: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  placeholder: {
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#eee",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 10,
    borderRadius: 5,
    width: "100%",
  },
  errorText: {
    fontSize: 12,
    color: "red",
    alignSelf: "flex-start",
  },
});
