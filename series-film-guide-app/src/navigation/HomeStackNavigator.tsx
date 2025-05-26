import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { HomeStackParamList } from './types'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import HomeScreen from '../screens/HomeScreen';
import MovieDetailsScreen from '../screens/MovieDetailsScreen';
import SeriesDetailsScreen from '../screens/SeriesDetailsScreen';
import { useLanguage } from '../context/languageContext';


const Stack = createNativeStackNavigator<HomeStackParamList>();

const HomeStackNavigator = () => {
  const {language} = useLanguage();
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeScreen" component={HomeScreen} 
      options={{headerShown:true,
       title: language === 'en' ? 'Home' : 'Anasayfa',

      }}/>
      <Stack.Screen name="MovieDetail" component={MovieDetailsScreen}
       options={{headerShown:true,
         title: language === 'en' ? 'Movie Details' : 'Film Detayları',
       }}/>
      <Stack.Screen name="SeriesDetail" component={SeriesDetailsScreen} 
      options={{headerShown:true,
        title: language === 'en' ? 'Series Details' : 'Dizi Detayları',
      }}/>
    </Stack.Navigator>
  )
}

export default HomeStackNavigator

const styles = StyleSheet.create({})