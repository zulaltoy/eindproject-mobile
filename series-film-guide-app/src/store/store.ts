import { configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./favorites/slice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";

const persistConfig = {
    key: "state",
    storage : AsyncStorage,
}

const persistedReducer = persistReducer(persistConfig, favoritesReducer);
 
export const store =configureStore({
    reducer: {
        favorites: persistedReducer ,
    },
    middleware:(getDefaultMiddleware) =>
    getDefaultMiddleware({
        serializableCheck: {
            ignoredActions:[FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
    }),
});

export const persistedStore = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;