import { configureStore } from "@reduxjs/toolkit";
import slice from "./favorites/slice";

 
 export const store =configureStore({
    reducer: {
        favorites: slice,
    },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;