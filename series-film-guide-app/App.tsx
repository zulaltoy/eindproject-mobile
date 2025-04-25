import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import DrawerNavigator from './src/navigation/DrawerNavigator'; 
import 'react-native-gesture-handler';
import { useFonts, Felipa_400Regular } from '@expo-google-fonts/felipa';
export default function App() {

  const [fontsLoaded] = useFonts({
    Felipa_400Regular,
  });
  if (!fontsLoaded) {
    return(
      <View style={styles.container}>
        <Text>Loading...</Text>
        <StatusBar style="auto" />
      </View>
    )
  }
  return (
    <NavigationContainer>
      <DrawerNavigator />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
