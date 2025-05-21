import { createAsyncThunk, createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Movie, searchItem, Series } from "../../navigation/types";
import { getAuth } from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import { db } from "@/src/config/fireBase";
import { RootState } from "../store";

type FavoriteItem = Movie | Series;

interface FavoritesState {
  items: FavoriteItem[];
  loading: boolean;
}

const initialState: FavoritesState = {
  items: [],
  loading: false,
};

export const fetchFavoritesFromFirestore = createAsyncThunk(
  "favorites/fetchFromFirestore",
  async (_, thunkAPI) => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return thunkAPI.rejectWithValue("User not authenticated");

    const snapshot = await getDocs(
      collection(db, "users", user.uid, "favorites")
    );
    return snapshot.docs.map((doc) => doc.data() as FavoriteItem);
  }
);
export const addFavoriteToFirestore = createAsyncThunk(
  "favorites/addToFirestore",
  async (item: FavoriteItem, thunkAPI) => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return thunkAPI.rejectWithValue("User not authenticated");

    await setDoc(
      doc(db, "users", user.uid, "favorites", item.id.toString()),
      item
    );
    return item;
  }
);
export const removeFavoriteFromFirestore = createAsyncThunk(
  "favorite/removeFavoriteFromFirestore",
  async (itemId: number, thunkAPI) => {
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) {
      return thunkAPI.rejectWithValue("User not logged in");
    }

    await deleteDoc(doc(db, "users", user.uid, "favorites", itemId.toString()));
    return itemId;
  }
);

const FavoritesSlice = createSlice({
  name: "favorites",
  initialState: initialState,
  reducers: {
    // addToFavorites: (state, action: PayloadAction<FavoriteItem>) => {
    //   const isExist = state.items.some(fav=> fav.id === action.payload.id);
    //   if(!isExist){
    //     return {
    //       ...state,
    //       items: [...state.items, action.payload],
    //     };
    //   }
    //   return state;
    // },
    // removeFromFavorites: (state, action: PayloadAction<number>) => {
    //   state.items = state.items.filter(item => item.id !== action.payload);
    //}
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchFavoritesFromFirestore.pending, (state) => {
        state.loading = true;
      })
      .addCase(
        fetchFavoritesFromFirestore.fulfilled,
        (state, action: PayloadAction<FavoriteItem[]>) => {
          state.items = action.payload;
          state.loading = false;
        }
      )
      .addCase(
        addFavoriteToFirestore.fulfilled,
        (state, action: PayloadAction<FavoriteItem | undefined>) => {
          if (
            action.payload &&
            !state.items.find((item) => item.id === action.payload!.id)
          ) {
            state.items.push(action.payload);
          }
        }
      )
      .addCase(
        removeFavoriteFromFirestore.fulfilled,
        (state, action: PayloadAction<number | undefined>) => {
          if (typeof action.payload === 'number') {
            state.items = state.items.filter(
              (item) => item.id !== action.payload
            );
          }
        }
      );
  },
});

//export const {addToFavorites, removeFromFavorites } = FavoritesSlice.actions;
export const selectFavorites = (state: RootState) => state.favorites.items;
export default FavoritesSlice.reducer;
