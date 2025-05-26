import React, { useEffect } from 'react';
import { View, Text, FlatList } from 'react-native';
import { useAppDispatch, useAppSelector } from '../hooks/redux';
import { RootState } from '../store/store';
import TitleText from '../components/titleText';
import { fetchFavoritesFromFirestore } from '../store/favorites/slice';
import { useLanguage } from '../context/languageContext';

const FavoritesScreen = () => {
  const {language} = useLanguage();
  const dispatch = useAppDispatch();
  const favorites = useAppSelector((state: RootState) => state.favorites.items);

  useEffect(() => {
    dispatch(fetchFavoritesFromFirestore());
  }, [dispatch]);

  const movieFavs = favorites.filter((item) => 'title' in item);
  const seriesFavs = favorites.filter((item) => 'name' in item);

  const renderFavoriteItem = ({ item }: { item: any }) => (
    <View>
      <Text>{'title' in item ? item.title : item.name}</Text>
    </View>
  );

  return (
    <View>
      <TitleText style={{ fontSize: 25, padding: 10, alignItems: 'center' }}>
        {language ==="en" ? 'Favorite Movies' : 'Favori Filmler' }
      </TitleText>
      <FlatList
        data={movieFavs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderFavoriteItem}
      />
      <TitleText style={{ fontSize: 25, padding: 10, alignItems: 'center' }}>
      {language ==="en" ? ' Favorite Series' : 'Favori Diziler' }
      </TitleText>
      <FlatList
        data={seriesFavs}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderFavoriteItem}
      />
    </View>
  );
};

export default FavoritesScreen;
