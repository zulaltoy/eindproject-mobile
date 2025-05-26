import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SearchScreen from "../screens/SearchScreen";
import HomeScreen from "../screens/HomeScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeStackNavigator from "./HomeStackNavigator";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import CinemaMapScreen from "../screens/CinemaMapScreen";
import { TabParamList } from "./types";
import { useLanguage } from "../context/languageContext";

const Tab = createBottomTabNavigator<TabParamList>();

const TabNavigator = () => {
  const {language} =useLanguage();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeStackNavigator}
        options={{
           tabBarLabel: language === 'en' ? 'Home' : 'Anasayfa',
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen name="SearchTab" component={SearchScreen} options={{
         tabBarLabel: language === 'en' ? 'Search' : 'Ara',
        tabBarIcon: ({ color, size }) => (
        
          <MaterialCommunityIcons name="magnify" color={color} size={size} />
        ),
      }}/>
      <Tab.Screen name="FavoritesTab" component={FavoritesScreen} options={{
        tabBarLabel: language === 'en' ? 'Favorites' : 'Favoriler',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="heart" color={color} size={size} />
        ),
      }} />
       <Tab.Screen name="CinemaTab" component={CinemaMapScreen} options={{
        tabBarLabel: language === 'en' ? 'Cinemas' : 'Sinemalar',
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="map" color={color} size={size} />
        ),
      }} />

    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({});
