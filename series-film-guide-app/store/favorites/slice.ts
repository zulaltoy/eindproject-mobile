import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Movie, searchItem, Series } from "../../src/navigation/types";


type FavoriteItem = Movie | Series;

interface FavoritesState {
  items: FavoriteItem[];
}

const initialState: FavoritesState = {
  items: [],
};

const slice = createSlice({
  name: "favorites",
  initialState,
  reducers: {
    addToFavorites: (state, action: PayloadAction<FavoriteItem>) => {
      const isExist = state.items.some(fav=> fav.id === action.payload.id);
      if(!isExist){
        return {
          ...state,
          items: [...state.items, action.payload],
        };
      }
      return state;
    },
    removeFromFavorites: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    }
  }
});

export const { addToFavorites, removeFromFavorites } = slice.actions;
export default slice.reducer;
