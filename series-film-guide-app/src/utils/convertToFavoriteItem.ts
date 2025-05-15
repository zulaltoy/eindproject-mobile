import { FavoriteItem } from "../navigation/types";

export const convertToFavoriteItem = (item: any , type: 'movie' | 'series'): FavoriteItem => {
  return {
    id: item.id,
    title: item.title,
    name: item.name,
    poster_path: item.poster_path,
    vote_average: item.vote_average,
    mediaType: type === 'series' ? 'tv' : 'movie',
  };
};