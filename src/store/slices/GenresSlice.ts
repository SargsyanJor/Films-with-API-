import { createSlice ,createAsyncThunk} from "@reduxjs/toolkit";
import { filmsAPI } from "../../api/api";

export const getGenresThunk =  createAsyncThunk(
  "getGenresThunk",
  async (_, {dispatch}) => {
    let response = await filmsAPI.getGenres()
    dispatch(getGenres(response.data.genres))
  }
)


const initialState = {
  genres: [],
};

const genresSlice = createSlice({
  name: "genresSlice",
  initialState,
  reducers: {
    getGenres(state, action) {
      state.genres = action.payload;
    },
  },
});


export const {getGenres} = genresSlice.actions
export default genresSlice.reducer