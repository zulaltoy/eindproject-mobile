import { BottomTabScreenProps } from "@react-navigation/bottom-tabs";
import { DrawerScreenProps } from "@react-navigation/drawer";
import { StackScreenProps } from "@react-navigation/stack";

export interface Movie {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
}
export interface Series {
  id: number;
  title: string;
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
  MovieDetail: { movieId: number };
  SeriesDetail: { seriesId: number };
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
};

export type DrawerParamList = {
  MainTabs: undefined;
  Profile: undefined;
  Settings: undefined;
};
export type StackNavProps<T extends keyof HomeStackParamList> =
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
