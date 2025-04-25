import { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput, FlatList } from 'react-native'
import { HomeStackParamList, searchItem } from '../navigation/types';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { searchMoviesAndSeries } from '../api/tmdb';


const SearchScreen = () => {
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState<searchItem[]>([]);
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();

  const handleSearch = async (text: string) => {
    setSearchText(text);
    if (text.length >= 2) {
      try {
        const data = await searchMoviesAndSeries(text);
        
        setSearchResults(data || []);
      } catch (error) {
        console.error(error);
      }
    } else {
      setSearchResults([]);
    }
  };

  const handleItemPress = (item: searchItem) => {
    if (item.media_type === 'movie') {
      navigation.navigate('MovieDetail', { url: `https://www.themoviedb.org/movie/${item.id}` });
    } else if (item.media_type === 'tv') {
      navigation.navigate('SeriesDetail', {url: `https://www.themoviedb.org/tv/${item.id}` });
    }
  };

  const renderItem = ({ item }: { item: searchItem }) => (
    <TouchableOpacity style={styles.itemContainer} onPress={() => handleItemPress(item)}>
      <Image
        source={{
          uri: item.poster_path
            ? `https://image.tmdb.org/t/p/w500${item.poster_path}`
            : "https://via.placeholder.com/100x150?text=No+Image",
        }}
        style={styles.poster}
      />
      <View style={styles.info}>
        <Text style={styles.title}>{item.title || item.name}</Text>
        <Text style={styles.subtitle}>
          {item.media_type === "movie" ? "Movie" : "Series"} • ⭐ {item.vote_average}
        </Text>
      </View>
    </TouchableOpacity>
  );
  return (
    <View style={styles.container}>
      <TextInput placeholder="Search for a movie or series"
      value={searchText}
      onChangeText={handleSearch}
      style={styles.input}
      />
      
      <FlatList
        data={searchResults}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}/>
    </View>
  );
};

export default SearchScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    backgroundColor: "#fff",
    paddingHorizontal: 15,
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 10,
    paddingHorizontal: 12,
    marginBottom: 15,
  },
  itemContainer: {
    flexDirection: "row",
    marginBottom: 12,
  },
  poster: {
    width: 100,
    height: 150,
    borderRadius: 8,
    backgroundColor: "#eee",
  },
  info: {
    marginLeft: 12,
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    marginTop: 4,
  },
});