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

const validationSchema = Yup.object().shape({
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const RegisterScreen = () => {

  const navigation = useNavigation<DrawerNavigationProp<DrawerParamList>>();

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
    <View
      style={{
        flex: 1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
        <Text style={{fontSize:20,fontWeight:"bold"}}>
           
        </Text>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Register</Text>
      <TextInput
        placeholder="First Name"
        value={values.firstName}
        onChangeText={handleChange("firstName")}
        onBlur={handleBlur("firstName")}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="next"
        autoComplete={Platform.OS ===  "android" ? "name" : "address-line1"}
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginVertical: 5,
        }}
        />
        <TextInput
        placeholder="Last Name"
        value={values.lastName}
        onChangeText={handleChange("lastName")}
        onBlur={handleBlur("lastName")}
        autoCorrect={false}
        autoCapitalize="none"
        returnKeyType="next"
        autoComplete={Platform.OS === "android" ? "name" : "address-line1"}
        style={{
          width: "100%",
          borderWidth: 1,
          borderColor: "#ccc",
          padding: 10,
          marginVertical: 5,
        }}
        />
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
