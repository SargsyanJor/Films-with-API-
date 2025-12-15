import {
  createSlice,
  createAsyncThunk,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";
import type { IGenreType } from "../../shared/types";

export const getGenresThunk = createAsyncThunk<Array<IGenreType>>(
  "getGenresThunk",
  async () => {
    const response = await filmsAPI.getGenres();
    return response.data.genres;
  }
);

interface IGenresStateType {
  genres: Array<IGenreType>;
  isPending: boolean;
}

const initialState: IGenresStateType = {
  genres: [],
  isPending: false,
};

const genresSlice = createSlice({
  name: "genresSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(getGenresThunk.pending, (state) => {
      state.isPending = true;
    });
    builder.addCase(
      getGenresThunk.fulfilled,
      (state: any, action: PayloadAction<Array<IGenreType>>) => {
        state.isPending = false;
        state.genres = action.payload;
      }
    
    );
    
  },
});

export default genresSlice.reducer;
