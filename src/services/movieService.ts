import axios from "axios";
import { Movie } from "../types/movie";
const myKey = import.meta.env.VITE_TMDB_TOKEN;

interface MovieResponse {
  results: Movie[];
  total_pages: number;
}

export const fetchMovies = async (name: string, page: number): Promise<MovieResponse> => {
  const url = `https://api.themoviedb.org/3/search/movie?query=${name}&page=${page}`;
  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      Authorization: `Bearer ${myKey}`,
    },
  };
  const response = await axios.get<MovieResponse>(url, options);
  return response.data;
};
