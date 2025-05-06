import { View, Text, FlatList } from 'react-native'
import React from 'react'
import {  useAppSelector } from '../hooks/redux'
import { RootState } from '../../store/store';
import TitleText from '../components/titleText';

const FavoritesScreen = () => {
  const favorites = useAppSelector((state:RootState) => state.favorites.items);

  const MovieFavs = favorites.filter((item) => 'title' in item);
  const SeriesFavs = favorites.filter((item) => 'name' in item);

  const renderItem = ({ item }: { item: any }) => {
    return (
      <View>
        <Text>{'title' in item ? item.title : item.name}</Text>
      </View>
    );
  };

  return (
    <View>
      <TitleText style={{fontSize:25 ,padding:10, alignItems: 'center'}}>Favorite Movies</TitleText>
      <FlatList
        data={MovieFavs }
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{ item.title}</Text>
          </View>
        )}/>
        <TitleText style={{fontSize:25 ,padding:10, alignItems: 'center'}}>Favorite Series</TitleText>
      <FlatList
        data={SeriesFavs }
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View>
            <Text>{ item.name}</Text>
          </View>
        )}/>
    </View>
  )
}

export default FavoritesScreen