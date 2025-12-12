import { configureStore } from "@reduxjs/toolkit";
import genresSlice from "./slices/GenresSlice"


const store = configureStore({
    reducer : {
        genresData : genresSlice
    }
})

export default store