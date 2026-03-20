// app.js - Controlador principal

document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const searchBtn = document.getElementById('search-btn');
  const searchResults = document.getElementById('search-results');
  const topRatedResults = document.getElementById('top-rated-results');
  const popularResults = document.getElementById('popular-results');
  const modal = document.getElementById('movie-modal');
  const tabs = document.querySelectorAll('.tab');

  // Tab navigation
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      document.getElementById(`${target}-section`).classList.add('active');

      // Load data on first tab switch
      if (target === 'top-rated' && topRatedResults.children.length === 0) loadTopRated();
      if (target === 'popular' && popularResults.children.length === 0) loadPopular();
    });
  });

  // Search
  searchBtn.addEventListener('click', performSearch);
  searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
  });

  async function performSearch() {
    const query = searchInput.value.trim();
    if (!query) return;
    searchResults.innerHTML = '<p style="color:#8b949e;text-align:center;grid-column:1/-1;padding:40px;">Buscando...</p>';
    try {
      const data = await searchMovies(query);
      renderMovies(searchResults, data.results);
    } catch (err) {
      searchResults.innerHTML = `<p style="color:#c00;text-align:center;grid-column:1/-1;">Error: ${err.message}</p>`;
    }
  }

  async function loadTopRated() {
    topRatedResults.innerHTML = '<p style="color:#8b949e;text-align:center;grid-column:1/-1;padding:40px;">Cargando...</p>';
    try {
      const data = await getTopRated();
      renderMovies(topRatedResults, data.results);
    } catch (err) {
      topRatedResults.innerHTML = `<p style="color:#c00;text-align:center;grid-column:1/-1;">Error: ${err.message}</p>`;
    }
  }

  async function loadPopular() {
    popularResults.innerHTML = '<p style="color:#8b949e;text-align:center;grid-column:1/-1;padding:40px;">Cargando...</p>';
    try {
      const data = await getPopular();
      renderMovies(popularResults, data.results);
    } catch (err) {
      popularResults.innerHTML = `<p style="color:#c00;text-align:center;grid-column:1/-1;">Error: ${err.message}</p>`;
    }
  }

  // Modal close
  modal.querySelector('.modal-close').addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.add('hidden');
  });
});
