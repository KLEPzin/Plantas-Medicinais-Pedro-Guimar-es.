// Usos populares são descritos como tradição cultural, não como tratamento recomendado.
const plants = [
  { name:'Boldo-miúdo', scientific:'Coleus neochilus', usage:'Uso popular relatado para desconfortos digestivos. Não há indicação terapêutica da Anvisa para esta espécie nesta página; o nome “boldo” também pode se referir a plantas diferentes.', terms:'digestão má digestão estômago desconforto digestivo', source:'https://rd.uffs.edu.br/bitstream/prefix/2597/1/Hentges.pdf', sourceLabel:'Pesquisa etnobotânica — usos populares registrados' },
  { name:'Hortelã-verde', scientific:'Mentha spicata', usage:'Muito usada como erva aromática e em preparações caseiras. O uso popular inclui conforto digestivo, mas isso não significa que trate uma doença.', terms:'digestão má digestão gases barriga estômago culinária', source:'https://www.saovendelino.rs.gov.br/site/plantas-medicinais', sourceLabel:'Prefeitura de São Vendelino — plantas medicinais' },
  { name:'Boldo-de-jardim', scientific:'Plectranthus barbatus', usage:'A Anvisa descreve uso tradicional adulto para auxiliar no alívio de sintomas dispépticos. A preparação fitoterápica é contraindicada para menores de 18 anos, gestantes e lactantes, entre outros grupos. Não use por conta própria.', terms:'digestão má digestão dispepsia estômago', source:'https://www.gov.br/anvisa/pt-br/assuntos/fiscalizacao-e-monitoramento/farmacopeia/formulario-fitoterapico', sourceLabel:'Anvisa — Formulário de Fitoterápicos' },
  { name:'Hortelã-graúda', scientific:'Coleus amboinicus', usage:'Na tradição popular, as folhas são usadas em preparações para tosse e desconforto na garganta. Isso não comprova eficácia para gripe, infecções ou outras doenças.', terms:'tosse garganta gripe rouquidão respiração resfriado', source:'https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/125/2023/04/13-100034/Cartilha_Plantas_Medicinais_Campinas.pdf', sourceLabel:'Prefeitura de Campinas — cartilha de plantas medicinais' },
  { name:'Hortelã-graúda variegata', scientific:"Coleus amboinicus 'Variegatus'", usage:'É uma forma variegada da hortelã-graúda. Os usos populares atribuídos à espécie não comprovam benefício específico desta variedade nem tornam seguro consumi-la.', terms:'tosse garganta gripe rouquidão folhas variegata', source:'https://portal-adm.campinas.sp.gov.br/sites/default/files/secretarias/arquivos-avulsos/125/2023/04/13-100034/Cartilha_Plantas_Medicinais_Campinas.pdf', sourceLabel:'Prefeitura de Campinas — cartilha de plantas medicinais' },
  { name:'Terramicina', scientific:'Alternanthera brasiliana', usage:'Há relatos de uso popular para inflamação, dor e desconfortos intestinais. O apelido “terramicina” não quer dizer que a planta seja antibiótico; esses usos não substituem avaliação de saúde.', terms:'inflamação dor diarreia intestino ferida', source:'https://www.itaipu.gov.br/sites/default/files/af_df/Fichas_Plantas_Medicinais_Show_Rural_2022.pdf', sourceLabel:'Itaipu — fichas de plantas medicinais (uso popular)' },
  { name:'Cana-de-macaco', scientific:'Costus spiralis', usage:'Existem registros de usos tradicionais em comunidades, inclusive para desconfortos urinários. Não há base para afirmar que previna ou trate doença renal; não use para substituir cuidados de saúde.', terms:'rins renal urina urinário dor nos rins', source:'https://www.mg.gov.br/system/files/media/iepha/documento_detalhado/2026/bens-registrados/comunidade-dos-arturos/ipac_comunidade_arturos.pdf', sourceLabel:'IEPHA-MG — registro de saberes tradicionais' },
  { name:'Manjericão-de-folha-larga', scientific:'Ocimum basilicum', usage:'É principalmente uma erva aromática e condimento culinário. Há usos populares variados, mas não atribuímos a esta amostra um tratamento para doenças.', terms:'culinária aroma tempero digestão', source:'https://www.gov.br/anvisa/pt-br/setorregulado/regularizacao/agrotoxicos/monografias/monografias-autorizadas/m-n-o/o23-ocimum-basilicum.pdf', sourceLabel:'Anvisa — monografia de Ocimum basilicum' },
  { name:'Alecrim', scientific:'Salvia rosmarinus', usage:'A Agência Europeia de Medicamentos reconhece uso tradicional das folhas para alívio de sintomas leves de má digestão e espasmos gastrointestinais. “Uso tradicional” não significa eficácia comprovada por estudos clínicos.', terms:'digestão má digestão dispepsia cólica estômago', source:'https://www.ema.europa.eu/en/medicines/herbal/rosmarini-folium', sourceLabel:'Agência Europeia de Medicamentos — monografia' },
  { name:'Manjericão-sagrado', scientific:'Ocimum tenuiflorum', usage:'Conhecido como tulsi e valorizado nas tradições do sul da Ásia, incluindo Ayurveda. Os usos tradicionais variam; esta página não indica a planta para tratar sintomas ou doenças.', terms:'tulsi tradição ayurveda aroma culinária', source:'https://pcimh.gov.in/WriteReadData/RTF1984/OHOScompressed.pdf', sourceLabel:'Farmacopeia indiana — monografia de Ocimum tenuiflorum' }
].map((plant, index) => ({
  ...plant,
  id:index + 1,
  image:`assets/planta-${String(index + 1).padStart(2,'0')}.jpeg`,
  keywords:`amostra ${index + 1} amostra ${String(index + 1).padStart(2,'0')} ${plant.name} ${plant.scientific} ${plant.terms} horta cultivo`
}));

const grid = document.querySelector('#plant-grid');
const search = document.querySelector('#plant-search');
const results = document.querySelector('#search-results');
const clearButton = document.querySelector('#clear-search');

function cardMarkup(plant) {
  return `<article class="plant-card" id="amostra-${plant.id}">
    <img src="${plant.image}" alt="${plant.name}, ${plant.scientific}, cultivada na horta do projeto" loading="lazy">
    <div class="plant-info"><span class="number">AMOSTRA · ${String(plant.id).padStart(2, '0')}</span>
    <h3>${plant.name}</h3><i class="scientific-name">${plant.scientific}</i>
    <p>${plant.usage}</p><a class="plant-source" href="${plant.source}" target="_blank" rel="noreferrer">${plant.sourceLabel} ↗</a></div>
  </article>`;
}

grid.innerHTML = plants.map(cardMarkup).join('');

function searchPlants() {
  const normalize = value => value.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const term = normalize(search.value.trim());
  if (!term) {
    results.innerHTML = '';
    return;
  }
  const matches = plants.filter(plant => normalize(`${plant.name} ${plant.keywords}`).includes(term));
  if (matches.length) {
    results.innerHTML = matches.map(plant => `<a class="result-item" href="#amostra-${plant.id}"><span><b>${plant.name}</b><small>${plant.usage}</small></span><span>↗</span></a>`).join('');
  } else {
    results.innerHTML = '<p class="no-results">Nenhuma ficha corresponde a essa busca. Os usos mencionados são tradicionais ou populares, não uma recomendação para tratar sintomas. Se você está passando mal, fale com um adulto de confiança e procure um profissional de saúde.</p>';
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
