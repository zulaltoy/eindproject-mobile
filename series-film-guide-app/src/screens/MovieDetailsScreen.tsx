import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { useRoute } from '@react-navigation/native'
import { HomeStackNavProps } from '../navigation/types'
import WebView from 'react-native-webview'

const MovieDetailsScreen = () => {
  const {params} = useRoute<HomeStackNavProps<"MovieDetail">["route"]>()
  return (
    <View style={{flex:1 }} >
      <WebView source={{uri: params.url}} 
      style={{flex:1,  width: '100%', height: '100%'}}/>
    </View>
  )
}

export default MovieDetailsScreen

const styles = StyleSheet.create({})