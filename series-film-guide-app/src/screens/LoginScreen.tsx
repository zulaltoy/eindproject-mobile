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
import { auth } from "../config/fireBase";
import { signInWithEmailAndPassword } from "firebase/auth";
import CustomButton from "../components/CustomButton";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../navigation/types";
import { useLanguage } from "../context/languageContext";

type AuthStackNavigation = StackNavigationProp<AuthStackParamList, "login">;

// const validationSchema = Yup.object().shape({
//   email: Yup.string().email("Invalid email").required("Email is required"),
//   password: Yup.string().required("Password is required"),
// });

const LoginScreen = () => {
  const { language ,toggleLanguage} = useLanguage();
  const navigation = useNavigation<AuthStackNavigation>();

   const validationSchema = useMemo(() => {
    return Yup.object().shape({
       email: Yup.string().email(language === "en" ? "Invalid email" : "Gecersiz e-posta")
       .required(language === "en" ? "Email is required" : "E-posta gerekli"),
        password: Yup.string().required(language === "en" ? "Password is required" : "Şifre gerekli"),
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
      email: "",
      password: "",
    },
    onSubmit: async (values) => {
      console.log("Form values: ", values);
      try {
        const userDetails = await signInWithEmailAndPassword(
          auth,
          values.email,
          values.password
        );
        console.log(userDetails.user);
      } catch (error) {
        console.log("Error creating user: ", error);
      }
    },
    validationSchema,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {language === "en" ? "Log in" : "Giriş Yap"}
      </Text>

      <TextInput
        placeholder={language === "en" ? "Email" : "E-posta"}
        value={values.email}
        onChangeText={handleChange("email")}
        onBlur={handleBlur("email")}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="next"
        keyboardType="email-address"
        autoComplete={Platform.OS === "android" ? "email" : "address-line1"}
        style={styles.input}
      />
      {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

      <TextInput
        placeholder={language === "en" ? "Password" : "Şifre"}
        value={values.password}
        autoComplete="password"
        secureTextEntry
        onBlur={handleBlur("password")}
        onChangeText={(text) => setFieldValue("password", text)}
        style={styles.input}
      />
      {errors.password ? (
        <Text style={styles.error}>{errors.password}</Text>
      ) : null}

      <CustomButton
        title={language === "en" ? "Log in" : "Giriş Yap"}
        onPress={() => handleSubmit()}
      />
      <TouchableOpacity onPress={toggleLanguage}>
        <Text style={styles.linkText}>
          {language === "en" ? "Change Language" : "Dili Değiştir"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("register")}>
        <Text style={styles.linkText}>
          {language === "en"
            ? "Don't have an account? Register here"
            : "Hesabın yok mu? Buradan kayıt ol"}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

export default LoginScreen;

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
