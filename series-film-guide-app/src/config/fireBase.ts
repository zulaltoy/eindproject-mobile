import AsyncStorage from "@react-native-async-storage/async-storage";
import { initializeApp } from "firebase/app";
import { initializeAuth, getAuth,getReactNativePersistence } from "firebase/auth";
// import { getReactNativePersistence } from "firebase/auth/react-native";
import{getFirestore} from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAmLmDLJEGIkAlet6X1TrtPY05VY3mELmE",
  authDomain: "movies-series-guide-app.firebaseapp.com",
  projectId: "movies-series-guide-app",
  storageBucket: "movies-series-guide-app.firebasestorage.app",
  messagingSenderId: "1051986109915",
  appId: "1:1051986109915:web:31aa97d78735b1c40333fe"
};

export const app = initializeApp(firebaseConfig);

initializeAuth(app,{
    persistence: getReactNativePersistence(AsyncStorage),

});

export const auth = getAuth(app);

export const db = getFirestore(app);