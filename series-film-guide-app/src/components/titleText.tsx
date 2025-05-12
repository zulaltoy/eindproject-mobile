import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

type TitleTextProps ={
    children: React.ReactNode;
    style?: object;
};

const titleText = ({children,style}: TitleTextProps) => {
  return (
    
      <Text style={[styles.titleText,style]}>{children}</Text>
    
  )
};

export default titleText;

const styles = StyleSheet.create({
    titleText: {
        fontSize: 25,
        fontFamily: 'Felipa_400Regular', 
        color: '#0a0909',
      },
})