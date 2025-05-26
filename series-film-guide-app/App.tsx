import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import DrawerNavigator from "./src/navigation/DrawerNavigator";
import "react-native-gesture-handler";
import { useFonts, Felipa_400Regular } from "@expo-google-fonts/felipa";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";
import { persistedStore, store } from "./src/store/store";
import { PersistGate } from "redux-persist/integration/react";
import { useForegroundPermissions } from "expo-location";
import { auth } from "./src/config/fireBase";
import { onAuthStateChanged, Unsubscribe } from "firebase/auth";
import * as SplashScreen from "expo-splash-screen";
import AuthStackNavigator from "./src/navigation/AuthStackNavigator";
import { LanguageProvider } from "./src/context/languageContext";

const queryClient = new QueryClient();

SplashScreen.preventAutoHideAsync();

export default function App() {
  const [locationStatus, requestLocationPermission] =
    useForegroundPermissions();

  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [fontsLoaded, fontError] = useFonts({
    Felipa_400Regular,
  });

  useEffect(() => {
    requestLocationPermission();
  }, []);

  useEffect(() => {
    let unsubscribe: Unsubscribe;
    if (fontsLoaded) {
      unsubscribe = onAuthStateChanged(auth, (user) => {
        console.log("current user :", user);
        //setIsLoggedIn(!!user);
        //setIsLoggedIn((prevValue) => !prevValue);
        setIsLoggedIn(user !== null);
        SplashScreen.hideAsync();

      });
    }
    return () => {
      if (unsubscribe) {
        unsubscribe();
      }
    };
  }, [fontsLoaded]);

  if (!fontsLoaded || fontError) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
        <StatusBar style="auto" />
      </View>
    );
  }

  return (
    <Provider store={store}>
      <PersistGate persistor={persistedStore}>
        <QueryClientProvider client={queryClient}>
          <LanguageProvider>
          <NavigationContainer>
            {isLoggedIn ? ( <DrawerNavigator /> ) : ( <AuthStackNavigator />)}
          </NavigationContainer>
          </LanguageProvider>
        </QueryClientProvider>
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
});
