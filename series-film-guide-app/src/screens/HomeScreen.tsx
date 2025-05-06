import {
  ActivityIndicator,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import React, { useEffect, useState } from "react";
import { StackNavigationProp } from "@react-navigation/stack";
import { HomeStackParamList, Movie, Series } from "../navigation/types";
import { useNavigation } from "@react-navigation/native";
import { fetchPopularMovies, fetchPopularSeries } from "../api/tmdb";
import { FlatList } from "react-native-gesture-handler";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import TitleText from "../components/titleText";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { addToFavorites, removeFromFavorites } from "../../store/favorites/slice";

type HomeScreenNavigationProp = StackNavigationProp<
  HomeStackParamList,
  "HomeScreen"
>;

const HomeScreen = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [series,setSeries] = useState<Series[]>([]);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation<HomeScreenNavigationProp>();

  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorites.items);


  useEffect(() => {
    const loadData = async () => {
      try {
        const movieData = await fetchPopularMovies();
        const seriesData = await fetchPopularSeries();
        setMovies(movieData);
        setSeries(seriesData);
      } catch (error) {
        console.error("Error fetching movies", error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, []);

  const isFavorite = (item: Movie | Series) => {
    return favorites.some((favorite) => favorite.id === item.id);
  }

  const toggleFavorite = (item: Movie | Series) => {
    if(isFavorite(item)) {
      dispatch(removeFromFavorites(item.id));
    } else {
      dispatch(addToFavorites(item));
    }
  };

  if (loading) {
    return (
      <View >
      <ActivityIndicator
        size="large"
        color="tomato"
        style={{ flex: 1, justifyContent: "center",alignItems: "center" }}
      />
      </View>
    );
  }

  const renderItem=(item: Movie | Series ,type: "movie" | "series") => (
    <View style={{flex:1, alignItems: 'center', marginRight: 10}}>
      <TouchableOpacity
        onPress={() =>
          navigation.navigate(type === "movie" ? "MovieDetail" : "SeriesDetail", {
            url: `https://www.themoviedb.org/${type}/${item.id}`,
          })
        }
      >
         <View style={{ position: "relative",width: 120,height: 180, borderRadius:10,overflow:"hidden"}}>
        <Image
          source={{
            uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`,
          }}
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 10,
          }}
        />
      
      <TouchableOpacity onPress={() => toggleFavorite(item)}
        style={{
          position: "absolute",
          top: 5,
          right: 5,
          backgroundColor: "rgba(255,255,255,0.8)",
          borderRadius: 15,
          padding: 4,
          elevation: 2,
        }}>
        <MaterialCommunityIcons
          name={isFavorite(item) ? "heart" : "heart-outline"}
          size={20}
          color="tomato"
        />
      </TouchableOpacity>
      </View>
      </TouchableOpacity>
     
      <Text style={{flex:1, fontSize: 14, fontWeight: "bold",
         textAlign:"center",marginTop:4, flexWrap:"wrap"}} numberOfLines={1}
      >
        {type === "movie" ? (item as Movie).title : (item as Series).name}
      </Text>

      <Text style={{ fontSize: 12, color: "gray" }}>
        ⭐ {type === "movie" ? (item as Movie).vote_average : (item as Series).vote_average}
      </Text>
      
    </View>
  );

  return(
    <View style={{ flex: 1, paddingTop: 10, backgroundColor: "#fff" }}>
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 15,
          marginBottom: 5,
          marginTop: 15,
          gap: 8,
        }}
      >
        <MaterialCommunityIcons name="movie-open" size={24} color="tomato" />
        <TitleText style={{ fontSize: 22 }}>Popular Movies</TitleText>
      </View>

      <FlatList
        horizontal
        data={movies}
        renderItem={({ item }) => renderItem(item, "movie")}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 10, paddingBottom: 10 }}
      />

      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          marginLeft: 15,
          marginBottom: 5,
          marginTop: 15,
          gap: 8,
        }}
      >
        <MaterialCommunityIcons name="television-play" size={24} color="dodgerblue" />
        <TitleText style={{ fontSize: 22 }}>Popular Series</TitleText>
      </View>

      <FlatList
        horizontal
        data={series}
        renderItem={({ item }) => renderItem(item, "series")}
        keyExtractor={(item) => item.id.toString()}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingLeft: 10, paddingBottom: 10 }}
      />
    </View>
  );
};

  // const renderMovieItem=(item:Movie )=>(
  //   <TouchableOpacity
  //   style={{marginRight: 10 ,width: 120}}
  //     onPress={() =>
  //       navigation.navigate("MovieDetail", 
  //         { url:`https://www.themoviedb.org/movie/${item.id}`,})
  //     }
  //   >
  //     <Image
  //       source={{
  //         uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
  //       }}
  //       style={{width: 120, height: 180, borderRadius: 10 ,marginBottom: 5}}
        
  //     />
  //     <Text style={{
  //         fontSize: 14,
  //         fontWeight: 'bold',
  //       }}
  //       numberOfLines={1}>{item.title}</Text>
  //     <Text style={{ fontSize: 12, color: 'gray' }}>⭐ {item.vote_average}</Text>
  //   </TouchableOpacity>
  // );
  // const renderSeriesItem=(item:Series )=>(
  //   <TouchableOpacity
  //   style={{marginRight: 10 ,width: 120}}
  //     onPress={() =>
  //       navigation.navigate("SeriesDetail", 
  //         { url:`https://www.themoviedb.org/movie/${item.id}`, })
  //     }
  //   >
  //     <Image
  //       source={{
  //         uri: `https://image.tmdb.org/t/p/w500${item.poster_path}`
  //       }}
  //       style={{width: 120, height: 180, borderRadius: 10 ,marginBottom: 5}}
        
  //     />
  //     <Text style={{
  //         fontSize: 14,
  //         fontWeight: 'bold',
  //       }}
  //       numberOfLines={1}>{item.name}</Text>
  //     <Text style={{ fontSize: 12, color: 'gray' }}>⭐ {item.vote_average}</Text>
  //   </TouchableOpacity>
  // );

//   return (
//     <View style={{ flex: 1, paddingTop: 10, backgroundColor: '#fff' }}>

//       <View
//         style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           marginLeft: 15,
//           marginBottom: 5,
//           marginTop: 15,
//           gap: 8,
//         }}
//       >
//         <MaterialCommunityIcons name="movie-open" size={24} color="tomato" />
//         <TitleText style={{ fontSize: 22 }}>Popular Movies</TitleText>
//       </View>

      
//       <FlatList
//         horizontal
//         data={movies}
//         renderItem={({ item }) => renderMovieItem(item)}
//         keyExtractor={(item) => item.id.toString()}
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={{ paddingLeft: 10, paddingBottom: 10 }}
//       />

      
//       <View
//         style={{
//           flexDirection: 'row',
//           alignItems: 'center',
//           marginLeft: 15,
//           marginBottom: 5,
//           marginTop: 15,
//           gap: 8,
//         }}
//       >
//         <MaterialCommunityIcons name="television-play" size={24} color="dodgerblue" />
//         <TitleText style={{ fontSize: 22}}>Popular Series</TitleText>
//       </View>

      
//       <FlatList
//         horizontal
//         data={series}
//         renderItem={({ item }) => renderSeriesItem(item)}
//         keyExtractor={(item) => item.id.toString()}
//         showsHorizontalScrollIndicator={false}
//         contentContainerStyle={{ paddingLeft: 10, paddingBottom: 10 }}
//       />
//     </View>
//   );
// };

export default HomeScreen;


