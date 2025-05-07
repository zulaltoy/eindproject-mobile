import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Movie, searchItem, Series } from "../../navigation/types";


type FavoriteItem = Movie | Series;

interface FavoritesState {
  items: FavoriteItem[];
}

const initialState: FavoritesState = {
  items: [],
};

const FavoritesSlice = createSlice({
  name: "favorites",
  initialState: initialState,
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

export const {addToFavorites, removeFromFavorites } = FavoritesSlice.actions;
export default FavoritesSlice.reducer;
