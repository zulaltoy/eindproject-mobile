import { combineReducers, configureStore } from "@reduxjs/toolkit";
import favoritesReducer from "./favorites/slice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { FLUSH, PAUSE, PERSIST, persistReducer, persistStore, PURGE, REGISTER, REHYDRATE } from "redux-persist";
import userReducer from "./user/slice";

const rootReducer = combineReducers({
    favorites: favoritesReducer,
    user: userReducer,
})
const persistConfig = {
    key: "root",
    storage : AsyncStorage,
}

const persistedReducer = persistReducer(persistConfig, rootReducer);
 
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
            },
        }),
});

export const persistedStore = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;