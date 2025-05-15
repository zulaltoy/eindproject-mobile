import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Movie, searchItem, Series } from "../../navigation/types";
import { FavoriteItem } from "../../navigation/types";
import { addFavorite, getFavorites, removeFavorite } from "@/src/firebase/fireStoreFavorites";
import { number, string } from "yup";




interface FavoritesState {
  items: FavoriteItem[];
  loading: boolean;
}

const initialState: FavoritesState = {
  items: [] as FavoriteItem[],
  loading:false,
};
export const fetchFavorites = createAsyncThunk(
  "favorites/fetchFavorites",
  async(uid:string)=>{
    return await getFavorites(uid);
  }
);
export const addFavoriteAsync = createAsyncThunk(
  "favorites/addFavorite",
 async ({ uid, item }: { uid: string; item: FavoriteItem }) => {
    await addFavorite(uid, item);
    return item;
  }
);
export const removeFavoriteAsync = createAsyncThunk(
  "favorites/removeFavorite",
  async({uid,tmdbId}:{uid: string; tmdbId: number})=>{
    await removeFavorite(uid,tmdbId);
    return tmdbId;
  }
)

const FavoritesSlice = createSlice({
  name: "favorites",
  initialState: initialState,
  reducers:{},
  extraReducers:(builder) => {
    builder
    .addCase(fetchFavorites.pending,(state) =>{
      state.loading = true;
    })
    .addCase(fetchFavorites.fulfilled , (state,action: PayloadAction<FavoriteItem[]>) =>{
      state.items = action.payload;
      state.loading =false;
    })
    .addCase(addFavoriteAsync.fulfilled, (state,action : PayloadAction<FavoriteItem>) =>{
      state.items.push(action.payload);
    })
    .addCase(removeFavoriteAsync.fulfilled, (state, action : PayloadAction<number>) =>{
      state.items = state.items.filter((item) => item.id !== action.payload)

    })
  }
});


export default FavoritesSlice.reducer;
