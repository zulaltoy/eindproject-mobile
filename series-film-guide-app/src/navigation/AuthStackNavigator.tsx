import { View, Text } from 'react-native'
import React from 'react'
import LoginScreen from '../screens/LoginScreen'
import { createStackNavigator } from '@react-navigation/stack'
import RegisterScreen from '../screens/RegisterScreen';
import { AuthStackParamList } from './types';

const AuthStack = createStackNavigator<AuthStackParamList>();

const AuthStackNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={{headerShown:false}}>
      <AuthStack.Screen name='login' component={LoginScreen}/>
    
      <AuthStack.Screen name='register' component={RegisterScreen}/>

    </AuthStack.Navigator>
  )
}

export default AuthStackNavigator