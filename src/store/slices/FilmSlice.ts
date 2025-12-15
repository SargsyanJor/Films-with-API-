import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";
import type { IFilmsType } from "../../shared/types";
import type { IGetFilmsType } from "../../api/api.type";

export const getFilmListThunk = createAsyncThunk<IGetFilmsType, number>(
  "getFilmListThunk",
  async (page) => {
    let response = await filmsAPI.getFilms(page);
    return response.data;
  }
);

interface IFilmStateType {
  film: Array<IFilmsType>;
  page: number;
  totalPages: number;
}

const initialState: IFilmStateType = {
  film: [],
  page: 1,
  totalPages: 0,
};

const filmSlice = createSlice({
  name: "filmSlice",
  initialState,
  reducers: {
    changePage(state, action) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(getFilmListThunk.fulfilled, (state, action) => {
      state.film = action.payload.results;
      state.totalPages = action.payload.total_pages;
    });
  },
});

export default filmSlice.reducer;

export const { changePage } = filmSlice.actions;
