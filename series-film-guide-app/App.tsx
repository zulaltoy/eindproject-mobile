import { NavigationContainer } from "@react-navigation/native";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import DrawerNavigator from "./src/navigation/DrawerNavigator";
import "react-native-gesture-handler";
import { useFonts, Felipa_400Regular } from "@expo-google-fonts/felipa";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Provider, useDispatch, useSelector } from "react-redux";
import { persistedStore, RootState, store } from "./src/store/store";
import { PersistGate } from "redux-persist/integration/react";
import { useForegroundPermissions } from "expo-location";
import { auth } from "./src/firebase/fireBaseConfig";
import { onAuthStateChanged, Unsubscribe } from "firebase/auth";
import * as SplashScreen from "expo-splash-screen";
import AuthStackNavigator from "./src/navigation/AuthStackNavigator";
import { clearUser, setUser } from "./src/store/user/slice";

const queryClient = new QueryClient();

SplashScreen.preventAutoHideAsync();

export default function App() {
  const dispatch =useDispatch();
  const user = useSelector((state:RootState)=> state.user.currentUser);
const [fontsLoaded, fontError] = useFonts({
    Felipa_400Regular,
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const [locationStatus, requestLocationPermission] =
    useForegroundPermissions();


  useEffect(() => {
    requestLocationPermission();
  }, []);

  useEffect(() => {
    let unsubscribe: Unsubscribe;
    if (fontsLoaded) {
      unsubscribe = onAuthStateChanged(auth, (user) => {
        console.log("current user :", user);
        SplashScreen.hideAsync();
        //setIsLoggedIn(!!user);
        if(user){
          dispatch(setUser(user));
          setIsLoggedIn(true)
        }else{
          dispatch(clearUser());
          setIsLoggedIn(false);
        }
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
          <NavigationContainer>
            {user ? ( <DrawerNavigator /> ) : ( <AuthStackNavigator />)}
          </NavigationContainer>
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
