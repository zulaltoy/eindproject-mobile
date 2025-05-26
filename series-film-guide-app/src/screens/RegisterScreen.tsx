import {
  Button,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useMemo } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { auth, db } from "../config/fireBase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import CustomButton from "../components/CustomButton";
import { useNavigation } from "@react-navigation/native";
import { DrawerParamList } from "../navigation/types";
import { DrawerNavigationProp } from "@react-navigation/drawer";
import { doc, setDoc } from "firebase/firestore";
import { useLanguage } from "../context/languageContext";

// const validationSchema = Yup.object().shape({
//   firstName: Yup.string().required("First name is required"),
//   lastName: Yup.string().required("Last name is required"),
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   password: Yup.string().required("Password is required"),
// });

const RegisterScreen = () => {

  const { language,toggleLanguage } = useLanguage();

  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();

  const validationSchema = useMemo(() => {
  return Yup.object().shape({
  firstName: Yup.string().required(language ==="en" ? "First name is required" : "Ad gerekli"),
  lastName: Yup.string().required(language ==="en" ? "Last name is required" : "Soyad gerekli"),
  email: Yup.string().email(language ==="en" ? "Invalid email" : "Gecersiz e-posta")
  .required(language ==="en" ? "Email is required" : "E-posta gerekli"),
  password: Yup.string().required(language ==="en" ? "Password is required" : "Şifre gerekli"),
});
}, [language]);

  const {
    values,
    errors,
    handleChange,
    handleSubmit,
    handleBlur,
    setFieldValue,
  } = useFormik({
    initialValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      console.log("Form values: ", values);
      try {
        const userDetails = await createUserWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        await updateProfile(userDetails.user, {
          displayName: `${values.firstName} ${values.lastName}`,
        });

        await setDoc(doc(db,"users",userDetails.user.uid),{
          email: values.email,
          firstName: values.firstName,
          lastName: values.lastName,
          favorites:[],
        });

        //navigation.navigate("MainTabs");
      } catch (error) {
        console.log("Error creating user: ", error);
      }
    },
    validationSchema,
  });

 return (
    <View style={styles.container}>
      <Text style={styles.title}>{language === 'en' ? 'Register' : 'Kayıt Ol'}</Text>

      <TextInput
        placeholder={language === 'en' ? "First Name" : "Ad"}
        value={values.firstName}
        onChangeText={handleChange("firstName")}
        onBlur={handleBlur("firstName")}
        style={styles.input}
      />

      <TextInput
        placeholder={language === 'en' ? "Last Name" : "Soyad"}
        value={values.lastName}
        onChangeText={handleChange("lastName")}
        onBlur={handleBlur("lastName")}
        style={styles.input}
      />

      <TextInput
        placeholder={language === 'en' ? "Email" : "E-posta"}
        value={values.email}
        onChangeText={handleChange("email")}
        onBlur={handleBlur("email")}
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />
      {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

      <TextInput
        placeholder={language === 'en' ? "Password" : "Şifre"}
        value={values.password}
        onChangeText={(text) => setFieldValue("password", text)}
        onBlur={handleBlur("password")}
        secureTextEntry
        style={styles.input}
      />
      {errors.password ? <Text style={styles.error}>{errors.password}</Text> : null}

      <CustomButton
        title={language === 'en' ? "Register" : "Kayıt Ol"}
        onPress={() => handleSubmit()}
      />

      <TouchableOpacity onPress={toggleLanguage}>
        <Text style={styles.linkText}>
          {language === "en" ? "Change Language" : "Dili Değiştir"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.linkText}>
          {language === "en" ? "Already have an account? Log in" : "Zaten hesabınız var mı? Giriş yap"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
export default RegisterScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
  },
  input: {
    width: "100%",
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
  },
  error: {
    color: "red",
    alignSelf: "flex-start",
  },
  linkText: {
    marginTop: 20,
    color: "blue",
    textDecorationLine: "underline",
  },
});

