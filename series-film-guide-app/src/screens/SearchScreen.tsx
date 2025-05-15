import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  View,
  Image,
  TouchableOpacity,
  TextInput,
  FlatList,
} from "react-native";
import { HomeStackParamList, searchItem } from "../navigation/types";
import { useNavigation } from "@react-navigation/native";
import { StackNavigationProp } from "@react-navigation/stack";
import { searchMoviesAndSeries } from "../api/tmdb";
import {  useSelector } from "react-redux";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { RootState } from "../store/store";
import { addFavoriteAsync, removeFavoriteAsync } from "../store/favorites/slice";
import { useAppDispatch } from "../hooks/redux";

const SearchScreen = () => {
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState<searchItem[]>([]);
  const navigation = useNavigation<StackNavigationProp<HomeStackParamList>>();
  
  const user =useSelector((state:RootState)=> state.user.currentUser);
  
  const dispatch = useAppDispatch();
  const favorites = useSelector(
    (state: RootState) => state.favorites.items
  );

  const isFavorite = (item: searchItem) => {
    return favorites.some((favorite) => favorite.id === item.id);
  };

  const handleAddToFavorites = (item: searchItem) => {
    if(!user){
      console.error("user not logged in")
      return;
    }
    if (item.media_type === "movie" && item.title && item.poster_path) {
      dispatch(
        addFavoriteAsync({
          uid: user.uid,
          item :{
            id: item.id,
            title: item.title,
          poster_path: item.poster_path,
          vote_average: item.vote_average,
          mediaType: "movie",

          }
          
        })
      );
    } else if (item.media_type === "tv" && item.name && item.poster_path) {
      dispatch(
        addFavoriteAsync({
          uid: user.uid,
          item: {
          id: item.id,
          name: item.name,
          poster_path: item.poster_path,
          vote_average: item.vote_average,
          mediaType: "tv",
        },
        })
      );
    } else {
      console.error("Invalid item data", item);
    }
  };

  const toggleFavorite = (item: searchItem) => {
    if(!user){
      console.error("user not logged in");
      return;
    }
    if (isFavorite(item)) {
      dispatch(removeFavoriteAsync({ uid: user.uid, tmdbId: item.id }));
    } else {
      handleAddToFavorites(item);
    }
  };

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
    if (item.media_type === "movie") {
      navigation.navigate("MovieDetail", {
        url: `https://www.themoviedb.org/movie/${item.id}`,
      });
    } else if (item.media_type === "tv") {
      navigation.navigate("SeriesDetail", {
        url: `https://www.themoviedb.org/tv/${item.id}`,
      });
    }
  };

  const renderItem = ({ item }: { item: searchItem }) => (
    <TouchableOpacity
      onPress={() => handleItemPress(item)}
      style={styles.cardContainer}
    >
      <View style={styles.posterContainer}>
        <Image
          source={{
            uri: item.poster_path
              ? `https://image.tmdb.org/t/p/w200${item.poster_path}`
              : "https://via.placeholder.com/100x150?text=No+Image",
          }}
          style={styles.poster}
        />

        <TouchableOpacity
          onPress={() => toggleFavorite(item)}
          style={styles.favoriteIcon}
        >
          <MaterialCommunityIcons
            name={isFavorite(item) ? "heart" : "heart-outline"}
            size={24}
            color="tomato"
          />
        </TouchableOpacity>
      </View>

      <Text style={styles.title}>
        {item.media_type === "movie" ? item.title : item.name}
      </Text>
      <Text style={styles.subtitle}>⭐ {item.vote_average}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Search for a movie or series"
        value={searchText}
        onChangeText={handleSearch}
        style={styles.input}
      />

      <FlatList
        data={searchResults}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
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
  cardContainer: {
    marginBottom: 20,
    alignItems: "center",
  },
  posterContainer: {
    position: "relative",
  },
  poster: {
    width: 120,
    height: 180,
    borderRadius: 12,
    backgroundColor: "#eee",
  },
  favoriteIcon: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: "rgba(255,255,255,0.7)",
    borderRadius: 20,
    padding: 4,
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginTop: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 14,
    color: "gray",
    textAlign: "center",
    marginTop: 4,
  },
});
