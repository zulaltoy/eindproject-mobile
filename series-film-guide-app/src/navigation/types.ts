import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { StackScreenProps } from "@react-navigation/stack";

export type FavoriteItem = {
  id: number;
  title?: string;
  name?:string;
  poster_path?: string;
  vote_average: number;
  mediaType: 'movie' | 'tv';
}
export type AuthStackParamList={
  login: undefined;
  register:undefined;
}
export interface Cinema{
  geometry: {
    coordinates: [number, number];
  };
  properties: {
    name: string;
    address_line1?: string;
    place_id: string;
  };
}

export type searchItem = {
  id: number;
  title?: string;
  name?: string;
  poster_path?: string | null;
  vote_average: number;
  media_type: "movie" | "tv";
};

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
}
export interface Series {
  id: number;
  name: string;
  poster_path: string;
  vote_average: number;
}

export interface MovieDetail extends Movie {
  overview: string;
  release_date: string;
  genres: { id: number; name: string }[];
  runtime: number;
}
export interface SeriesDetail extends Series {
  overview: string;
  first_air_date: string;
  genres: { id: number; name: string }[];
  seasons: number;
}

export type HomeStackParamList = {
  HomeScreen: undefined;
  MovieDetail: { url: string };
  SeriesDetail: { url: string };
};
export type SearchStackParamList = {
  SearchScreen: undefined;
  MovieDetail: { movieId: number };
  SeriesDetail: { seriesId: number };
};
export type FavoritesStackParamList = {
  FavoritesScreen: undefined;
};
export type TabParamList = {
  HomeTab: undefined;
  SearchTab: undefined;
  FavoritesTab: undefined;
  CinemaTab: undefined;
};

export type DrawerParamList = {
  MainTabs: undefined;
  Profile: undefined;
  Settings: undefined;
};
export type HomeStackNavProps<T extends keyof HomeStackParamList> =
  StackScreenProps<HomeStackParamList, T>;
  
export type TabNavProps<T extends keyof TabParamList> = BottomTabScreenProps<
  TabParamList,
  T
>;
export type DrawerNavProps<T extends keyof DrawerParamList> = DrawerScreenProps<
  DrawerParamList,
  T
>;

declare global {
  namespace ReactNavigation {
    interface RootParamList
      extends HomeStackParamList,
        SearchStackParamList,
        FavoritesStackParamList,
        TabParamList,
        DrawerParamList {}
  }
}
