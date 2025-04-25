import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { HomeStackParamList } from './types'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/HomeScreen';
import MovieDetailsScreen from '../screens/MovieDetailsScreen';
import SeriesDetailsScreen from '../screens/SeriesDetailsScreen';


const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackNavigator = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} options={{headerShown:false}}/>
      <Stack.Screen name="MovieDetail" component={MovieDetailsScreen} options={{headerShown:false}}/>
      <Stack.Screen name="SeriesDetail" component={SeriesDetailsScreen} options={{headerShown:false}}/>
    </Stack.Navigator>
  )
}

export default HomeStackNavigator

const styles = StyleSheet.create({})