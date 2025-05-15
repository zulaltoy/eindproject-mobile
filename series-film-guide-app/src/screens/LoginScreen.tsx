import {
  Button,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import React from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { auth } from "../firebase/fireBaseConfig";
import { signInWithEmailAndPassword } from "firebase/auth";
import CustomButton from "../components/CustomButton";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { AuthStackParamList } from "../navigation/types";
import { useDispatch } from "react-redux";
import { setUser } from "../store/user/slice";

type AuthStackNavigation = StackNavigationProp<AuthStackParamList, "login">;

const validationSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string().required("Password is required"),
});

const LoginScreen = () => {
  const navigation = useNavigation<AuthStackNavigation>();
  const dispatch = useDispatch();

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
        dispatch(setUser(userDetails.user)); ///
      } catch (error) {
        console.log("Error creating user: ", error);
      }
    },
    validationSchema,
  });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Log in</Text>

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
        style={styles.input}
      />
      {errors.email ? <Text style={styles.error}>{errors.email}</Text> : null}

      <TextInput
        placeholder="Password"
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

      <CustomButton title="Log in" onPress={() => handleSubmit()} />

      {/* ✅ Register butonu */}
      <TouchableOpacity onPress={() => navigation.navigate("register")}>
        <Text style={styles.linkText}>
          Don't have an account? Register here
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
