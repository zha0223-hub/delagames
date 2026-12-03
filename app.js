const grid = document.querySelector('#game-grid');
const search = document.querySelector('#search');
const empty = document.querySelector('#empty-state');
const count = document.querySelector('#game-count');
let activeFilter = 'All';

function render() {
  const term = search.value.trim().toLowerCase();
  const shown = games.filter(game => (activeFilter === 'All' || game.category === activeFilter) && `${game.title} ${game.category} ${game.description}`.toLowerCase().includes(term));
  count.textContent = String(shown.length).padStart(2, '0');
  grid.innerHTML = shown.map((game, index) => `
    <article class="game-card">
      <div class="game-art" style="background:${game.color}">
        <span class="game-number">DLG / ${String(games.indexOf(game)+1).padStart(2,'0')}</span>
        <span class="game-symbol" aria-hidden="true">${game.symbol}</span>
      </div>
      <div class="game-info">
        <div class="game-meta"><span class="tag">${game.category}</span></div>
        <h3>${game.title}</h3><p>${game.description}</p>
        <a class="play-link" href="${game.url}" target="_blank" rel="noopener noreferrer">Play game <span>↗</span></a>
      </div>
    </article>`).join('');
  empty.hidden = shown.length !== 0;
}

document.querySelectorAll('.filter').forEach(button => button.addEventListener('click', () => {
  document.querySelector('.filter.active')?.classList.remove('active');
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  render();
}));
search.addEventListener('input', render);
render();