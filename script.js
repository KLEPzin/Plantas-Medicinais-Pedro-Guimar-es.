// Os registros são numerados porque a identificação das espécies deve ser confirmada.
const plants = Array.from({ length: 10 }, (_, index) => ({
  id: index + 1,
  name: `Amostra ${String(index + 1).padStart(2, '0')}`,
  image: `assets/planta-${String(index + 1).padStart(2, '0')}.jpeg`,
  description: 'Registro fotográfico · identificação botânica a confirmar',
  keywords: `amostra ${index + 1} amostra ${String(index + 1).padStart(2, '0')} planta foto folhas cultivo horta projeto`
}));

const grid = document.querySelector('#plant-grid');
const search = document.querySelector('#plant-search');
const results = document.querySelector('#search-results');
const clearButton = document.querySelector('#clear-search');

function cardMarkup(plant) {
  return `<article class="plant-card">
    <img src="${plant.image}" alt="${plant.name}: planta cultivada no projeto; espécie a confirmar" loading="lazy">
    <div class="plant-info"><span class="number">REGISTRO · ${String(plant.id).padStart(2, '0')}</span>
    <h3>${plant.name}</h3><p>${plant.description}</p></div>
  </article>`;
}

grid.innerHTML = plants.map(cardMarkup).join('');

function searchPlants() {
  const term = search.value.trim().toLocaleLowerCase('pt-BR');
  if (!term) {
    results.innerHTML = '';
    return;
  }
  const matches = plants.filter(plant => `${plant.name} ${plant.keywords}`.toLocaleLowerCase('pt-BR').includes(term));
  if (matches.length) {
    results.innerHTML = matches.map(plant => `<a class="result-item" href="#colecao"><span><b>${plant.name}</b><small>${plant.description}</small></span><span>↗</span></a>`).join('');
  } else {
    results.innerHTML = '<p class="no-results">Nenhum registro corresponde a essa busca. A coleção ainda não contém informações confirmadas sobre nomes de espécies ou usos para sintomas. Para pesquisar saúde, consulte um profissional e fontes oficiais.</p>';
  }
}

search.addEventListener('input', searchPlants);
clearButton.addEventListener('click', () => { search.value = ''; searchPlants(); search.focus(); });

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));
