// api.js - Módulo de comunicación con TMDB API
const API_BASE = 'https://api.themoviedb.org/3';
const API_KEY = 'eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkMWIxZDlhNTNkMWQ5MjIyZmEwOGYzNWIyMjYxZWNiNyIsIm5iZiI6MTc3NDAzMDgwMS41MTYsInN1YiI6IjY5YmQ4ZmQxMDQzZTgzMzk3NDIyYTYwZSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.flSV8twDotVz6w_PZBzj4mD8WJ6uKYlcal6MPdXOuIk';
const IMG_BASE = 'https://image.tmdb.org/t/p/w500';

const headers = {
  'Authorization': `Bearer ${API_KEY}`,
  'Content-Type': 'application/json;charset=utf-8'
};

async function searchMovies(query) {
  const url = `${API_BASE}/search/movie?query=${encodeURIComponent(query)}&language=es-MX&page=1`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

async function getTopRated(page = 1) {
  const url = `${API_BASE}/movie/top_rated?language=es-MX&page=${page}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

async function getPopular(page = 1) {
  const url = `${API_BASE}/movie/popular?language=es-MX&page=${page}`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}

async function getMovieDetails(id) {
  const url = `${API_BASE}/movie/${id}?language=es-MX`;
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`Error ${res.status}`);
  return res.json();
}
