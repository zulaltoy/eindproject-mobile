import {
  Button,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { auth } from "../config/fireBase";
import {
  signInWithEmailAndPassword
} from "firebase/auth";
import CustomButton from "../components/CustomButton";

const validationSchema = Yup.object().shape({

  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const RegisterScreen = () => {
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
       console.log(userDetails.user)
      } catch (error) {
        console.log("Error creating user: ", error);
      }
    },
    validationSchema,
  });

  return (
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Log in</Text>
    
        <TextInput
        placeholder="Email"
        value={values.email}
        onChangeText={handleChange("email")}
        onBlur={handleBlur("email")}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="next"
        keyboardType="email-address"
        autoComplete={Platform.OS === "android" ? "email" : "address-line1"}
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginVertical: 5,
        }}
        />
        {errors.email ? <Text style={{ color: "red" }}>{errors.email}</Text> : null}
        <TextInput
        placeholder="Password"
        value={values.password}
        autoComplete="password"
        secureTextEntry
        onBlur={handleBlur("password")}
        onChangeText={(text)=>{
            setFieldValue("password", text);
        }}
          style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginVertical: 5,
        }}
        />
        <CustomButton
          title="Register"
          onPress={()=> handleSubmit()}
        />

    </View>
  );
};
export default RegisterScreen;

const styles = StyleSheet.create({});
