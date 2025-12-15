import type { IFilmsType, IGenreType } from "../shared/types";

interface IGetGenresResponseType {
  genres: Array<IGenreType>;
}

interface IGetFilmsType {
  page: number;
  results: Array<IFilmsType>;
  total_pages: number;
  total_results: number;
}

export type { IGetGenresResponseType,IGetFilmsType };
