import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import SearchScreen from "../screens/SearchScreen";
import HomeScreen from "../screens/HomeScreen";
import FavoritesScreen from "../screens/FavoritesScreen";
import HomeStackNavigator from "./HomeStackNavigator";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import CinemaMapScreen from "../screens/CinemaMapScreen";

const Tab = createBottomTabNavigator();

const TabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
      })}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackNavigator}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <MaterialCommunityIcons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tab.Screen name="Search" component={SearchScreen} options={{
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
        
          <MaterialCommunityIcons name="magnify" color={color} size={size} />
        ),
      }}/>
      <Tab.Screen name="Favorites" component={FavoritesScreen} options={{
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="heart" color={color} size={size} />
        ),
      }} />
       <Tab.Screen name="Nearby Cinemas" component={CinemaMapScreen} options={{
        headerShown: false,
        tabBarIcon: ({ color, size }) => (
          <MaterialCommunityIcons name="map" color={color} size={size} />
        ),
      }} />

    </Tab.Navigator>
  );
};

export default TabNavigator;

const styles = StyleSheet.create({});
