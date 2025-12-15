import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";

export const getMovieByIdThunk = createAsyncThunk(
  "getMovieByIdThunk",
  async (id: number) => {
    let response = await filmsAPI.getMovieById(id);
    return response.data;
  }
);

const getMovieByIdSlice = createSlice({
  name: "getMovieByIdSlice",
  initialState: {
    movie: [],
  },
  reducers: {
  },
  extraReducers: (builder) => {
    builder.addCase(getMovieByIdThunk.fulfilled, (state, action) => {
      state.movie = action.payload;
    })
}});

export default getMovieByIdSlice.reducer;
