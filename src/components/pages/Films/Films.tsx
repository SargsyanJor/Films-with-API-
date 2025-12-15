const imgUrl = "https://image.tmdb.org/t/p/w500/";
import { NavLink, } from "react-router-dom";
import "./Film.css";


export const Movie = ({ film }: any) => {

  return (
    <NavLink to={`/films/${film.id}`}>
      <div className="movies">
        <div className="movie">
          <h3>
            {film.title.length < 20
              ? film.title
              : film.title.slice(0, 20) + "..."}
          </h3>
          <img src={imgUrl + film.poster_path} />
        </div>
      </div>
    </NavLink>
  );
};
