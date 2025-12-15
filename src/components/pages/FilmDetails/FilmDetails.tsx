import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { getMovieByIdThunk } from "../../../store/slices/GetMovieByIdSlice";
import { useParams } from "react-router-dom";
const imgUrl = "https://image.tmdb.org/t/p/w500/"

export const FilmDetails = () => {
  const dispatch = useAppDispatch();
  
  const {movie} = useAppSelector((state:any) => state.movieData); 

  console.log(movie.backdrop_path)

  const { id } = useParams();

  useEffect(() => {
    dispatch(getMovieByIdThunk(Number(id)));
  }, [id]);



  return <div>
    <h1>{movie.title}</h1>
    <p>{movie.overview}</p>
    <p>{movie.release_date}</p>
    <img src={imgUrl  + movie.backdrop_path} alt="" />
  </div>;
};
