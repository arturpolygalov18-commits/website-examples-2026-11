const params = new URLSearchParams(location.search);
const query = (params.get('q') ?? '').trim();
const category = catalogCategories.find(item => item.id === params.get('category'));
const modelKey = params.get('model');

const get = id => document.getElementById(id);
const keyFor = product => product.image.slice(0, product.image.lastIndexOf('.'));
const categoryHref = id => 'catalog.html?category=' + encodeURIComponent(id);

function normalized(text) {
  return text.toLowerCase().replaceAll('ё', 'е').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

function appendSpecs(list, specs) {
  for (const [label, value] of specs) {
    const pair = document.createElement('div');
    const name = document.createElement('dt');
    const detail = document.createElement('dd');
    name.textContent = label;
    detail.textContent = value;
    pair.append(name, detail);
    list.append(pair);
  }
}

function renderProduct(product) {
  const card = get('product-template').content.firstElementChild.cloneNode(true);
  const href = 'catalog.html?' + new URLSearchParams({ model: keyFor(product), ...(query ? { q: query } : {}), ...(params.get('view') === 'all' ? { view: 'all' } : {}) });
  card.querySelector('.product-code').textContent = product.code;
  card.querySelector('h3').textContent = product.title;
  card.querySelector('.product-photo img').src = 'assets/catalog/' + product.image;
  card.querySelector('.product-photo').href = href;
  const link = card.querySelector('.product-link');
  link.href = href;
  link.setAttribute('aria-label', 'Открыть модель: ' + product.title);
  appendSpecs(card.querySelector('.product-specs'), product.specs);
  return card;
}

function filterProducts() {
  if (!query) return category ? catalogProducts.filter(product => product.group === category.id) : catalogProducts;
  const terms = normalized(query).split(' ').filter(Boolean);
  if (!terms.length) return [];

  return catalogProducts.filter(product => {
    const group = catalogCategories.find(item => item.id === product.group);
    const compactCode = normalized(product.code).replaceAll(' ', '');
    const searchable = normalized([
      product.title, product.code, compactCode, group.name,
      ...product.specs.map(spec => spec.join(' ')),
    ].join(' '));
    return terms.every(term => searchable.includes(term));
  });
}

function setPageTitle(title) {
  document.title = title + ' — WINSPORT';
  const search = get('query');
  if (search) search.value = query;
  get('catalog-overview').hidden = true;
  get('catalog-crumb').removeAttribute('aria-current');
  const crumb = get('current-crumb');
  crumb.textContent = title;
  crumb.hidden = false;
}

function showListing() {
  const products = filterProducts();
  const title = query ? 'Результаты поиска' : category?.name ?? 'Все модели оборудования';
  const words = { one: 'модель', few: 'модели', many: 'моделей', other: 'модели' };
  const count = new Intl.NumberFormat('ru-RU').format(products.length);
  const plural = new Intl.PluralRules('ru-RU').select(products.length);

  setPageTitle(title);
  get('results').hidden = false;
  get('catalog-title').textContent = title;
  get('model-count').textContent = `${count} ${words[plural]}`;

  const source = get('source-category');
  if (category && !query) {
    source.href = category.url;
    document.querySelector('.catalog-nav a[href$="=' + category.id + '"]')?.setAttribute('aria-current', 'page');
  } else {
    source.textContent = 'Полный каталог производителя';
  }

  get('product-results').append(...products.map(renderProduct));
  get('empty').hidden = products.length > 0;
}

function showDetail(product) {
  const group = catalogCategories.find(item => item.id === product.group);
  setPageTitle(product.title);

  const view = get('model-detail');
  const photo = view.querySelector('img');
  photo.src = 'assets/catalog/' + product.image;
  photo.alt = product.title;
  const groupLink = view.querySelector('.model-detail-category');
  groupLink.textContent = group.name;
  groupLink.href = categoryHref(group.id);
  get('model-detail-title').textContent = product.title;
  get('model-detail-code').textContent = product.code ? 'Артикул ' + product.code : '';
  appendSpecs(get('model-detail-specs'), product.specs);
  get('model-source').href = product.url;

  const back = get('model-back');
  if (query) {
    back.href = 'catalog.html?' + new URLSearchParams({ q: query });
    back.textContent = 'К результатам поиска';
  } else if (params.get('view') === 'all') {
    back.href = 'catalog.html?view=all';
    back.textContent = 'Ко всем моделям';
  } else {
    back.href = categoryHref(group.id);
  }
  view.hidden = false;
}

const product = catalogProducts.find(item => keyFor(item) === modelKey);
if (product) {
  showDetail(product);
} else if (query || category || params.get('view') === 'all') {
  showListing();
} else if (modelKey) {
  setPageTitle('Модель не найдена');
  get('model-missing').hidden = false;
}
