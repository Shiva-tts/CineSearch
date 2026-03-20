// ui.js - Módulo de renderizado de UI

function createMovieCard(movie) {
  const card = document.createElement('div');
  card.className = 'movie-card';
  card.onclick = () => showMovieDetail(movie.id);

  const posterHTML = movie.poster_path
    ? `<img src="${IMG_BASE}${movie.poster_path}" alt="${movie.title}" loading="lazy">`
    : `<div class="no-poster">🎬</div>`;

  const year = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  card.innerHTML = `
    ${posterHTML}
    <div class="info">
      <div class="title">${movie.title}</div>
      <div class="meta">
        <span>${year}</span>
        <span class="rating">⭐ ${rating}</span>
      </div>
    </div>
  `;
  return card;
}

function renderMovies(container, movies) {
  container.innerHTML = '';
  if (movies.length === 0) {
    container.innerHTML = '<p style="color:#8b949e;text-align:center;grid-column:1/-1;padding:40px;">No se encontraron resultados.</p>';
    return;
  }
  movies.forEach(movie => container.appendChild(createMovieCard(movie)));
}

async function showMovieDetail(id) {
  const modal = document.getElementById('movie-modal');
  const body = document.getElementById('modal-body');

  body.innerHTML = '<p style="text-align:center;padding:40px;color:#8b949e;">Cargando...</p>';
  modal.classList.remove('hidden');

  try {
    const movie = await getMovieDetails(id);
    const posterURL = movie.poster_path
      ? `${IMG_BASE}${movie.poster_path}`
      : '';
    const genres = movie.genres ? movie.genres.map(g => `<span>${g.name}</span>`).join('') : '';
    const year = movie.release_date ? movie.release_date.substring(0, 4) : 'N/A';

    body.innerHTML = `
      <div class="movie-detail">
        ${posterURL ? `<img src="${posterURL}" alt="${movie.title}">` : ''}
        <div class="detail-info">
          <h2>${movie.title}</h2>
          <div class="big-rating">⭐ ${movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A'}</div>
          <p style="color:#8b949e;font-size:0.9rem;">
            ${year} · ${movie.runtime || '?'} min · ${movie.vote_count || 0} votos
          </p>
          <p class="overview">${movie.overview || 'Sin sinopsis disponible.'}</p>
          <div class="detail-meta">${genres}</div>
        </div>
      </div>
    `;
  } catch (err) {
    body.innerHTML = `<p style="text-align:center;padding:40px;color:#c00;">Error al cargar detalle: ${err.message}</p>`;
  }
}
