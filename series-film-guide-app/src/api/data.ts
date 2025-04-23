import axios from 'axios';

const API_KEY = 'd2c1a205afb12cc4e989a93a9d333c46';
const BASE_URL = 'https://api.themoviedb.org/3';

export const fetchPopularMovies = async () => {
  const response = await axios.get(`${BASE_URL}/movie/popular?api_key=${API_KEY}`);
  return response.data;
};
