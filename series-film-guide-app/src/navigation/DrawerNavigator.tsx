import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createDrawerNavigator } from '@react-navigation/drawer'
import { DrawerParamList } from './types'
import TabNavigator from './TabNavigator';
import ProfileScreen from '../screens/ProfileScreen';
import SettingsScreen from '../screens/SettingsScreen';
import { useLanguage } from '../context/languageContext';


const Drawer = createDrawerNavigator<DrawerParamList>();

const DrawerNavigator = () => {
  const {language} = useLanguage();
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="MainTabs" component={TabNavigator} options={{ drawerLabel: language === 'en' ? 'Home' : 'Anasayfa' }} />
      <Drawer.Screen name="Profile" component={ProfileScreen}  options={{ drawerLabel: language === 'en' ? 'Profile' : 'Profil' }} />
      <Drawer.Screen name="Settings" component={SettingsScreen}  options={{ drawerLabel: language === 'en' ? 'Settings' : 'Ayarlar' }} />
    </Drawer.Navigator>
  )
}

export default DrawerNavigator

const styles = StyleSheet.create({})