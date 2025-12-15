import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { changePage, getFilmListThunk } from "../../../store/slices/FilmSlice";
import { Pagination } from "@mui/material";
import { Movie } from "../Films/Films";
import "./Home.css";

export const Films = () => {
  const dispatch = useAppDispatch();
  const { film, page, totalPages } = useAppSelector((state) => state.filmData);

  const maxPage = Math.min(totalPages, 500);

  useEffect(() => {
    dispatch(getFilmListThunk(page));
  }, [page]);

  const changePageF = (e: any, newPage: number) => {
    dispatch(changePage(newPage));
  };

  return (
    <div className="headerHome">
      <div className="homePagination">
        <Pagination
          defaultPage={page}
          count={maxPage}
          onChange={changePageF}
          color='standard'
        />
      </div>
      <div className="headerFilm">
        {film.map((film) => (
          <Movie key={film.id} film={film} />
        ))}
      </div>
    </div>
  );
};
