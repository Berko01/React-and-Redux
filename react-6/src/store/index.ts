import { configureStore } from "@reduxjs/toolkit"
import { setupListeners } from "@reduxjs/toolkit/query"
import { api } from "./apiSlice"
import albumsReducer from "./slices/albumsSlice"
import photosReducer from "./slices/photosSlice"

export const store = configureStore({
  reducer: {
    albums: albumsReducer,
    photos: photosReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
})

setupListeners(store.dispatch)

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
