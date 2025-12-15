import { configureStore } from "@reduxjs/toolkit";
import genresSlice from "./slices/GenresSlice";
import filmSlice from "./slices/FilmSlice"
import getMovieByIdSlice from "./slices/GetMovieByIdSlice";

const store = configureStore({
  reducer: {
    genresData: genresSlice,
    filmData : filmSlice,
    movieData : getMovieByIdSlice
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


export default store;
