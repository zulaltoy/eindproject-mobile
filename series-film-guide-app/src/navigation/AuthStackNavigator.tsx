import { View, Text } from 'react-native'
import React from 'react'
import LoginScreen from '../screens/LoginScreen'
import { createStackNavigator } from '@react-navigation/stack'
import RegisterScreen from '../screens/RegisterScreen';
import { AuthStackParamList } from './types';
import { useLanguage } from '../context/languageContext';

const AuthStack = createStackNavigator<AuthStackParamList>();

const AuthStackNavigator = () => {
   const {language} = useLanguage();
  return (
    <AuthStack.Navigator >
      <AuthStack.Screen name='login' component={LoginScreen}
       options={{
      headerShown: true,
      title: language === 'en' ? 'Login' : 'Giriş Yap',
    }}
      />
    
      <AuthStack.Screen name='register' component={RegisterScreen}
       options={{
      headerShown: true,
      title: language === 'en' ? 'Register' : 'Kayıt Ol',
    }}
      />

    </AuthStack.Navigator>
  )
}

export default AuthStackNavigator