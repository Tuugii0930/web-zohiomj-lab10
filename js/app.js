// Хуудасны логик
const album = new FeaturedAlbum(initialPhotos);
const gallery = document.getElementById('gallery');
const search = document.getElementById('search');
const placeSelect = document.getElementById('place');
const sortSelect = document.getElementById('sort');

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

// textContent ашигладаг тул хэрэглэгчийн бичсэн текст HTML болж ажиллахгүй
const makeCard = ({ id, title, place, date, likes, src }, featured) => {
  const button = el('button', { type: 'button', className: 'like', textContent: `♥ ${likes}` });
  button.dataset.id = id;
  button.setAttribute('aria-label', `${title}: like өгөх (${likes})`);
  return el('article', { className: featured ? 'card featured' : 'card' },
    el('img', { src, alt: title }),
    el('h3', { textContent: (featured ? '★ ' : '') + title }),
    el('p', { textContent: `${place} · ${date}` }),
    button);
};

const renderCards = (photos) => {
  const featuredIds = album.featured.map((p) => p.id);
  gallery.replaceChildren(...photos.map((p) => makeCard(p, featuredIds.includes(p.id))));
  document.getElementById('count').textContent = `${photos.length} / ${album.size} зураг`;
};

// Хайлт, газар, эрэмбэлэлтийг нэгтгэсэн одоогийн жагсаалт
const currentList = () => {
  let list = searchByTitle(album.photos, search.value);
  if (placeSelect.value) list = filterByPlace(list, placeSelect.value);
  return sortSelect.value === 'likes' ? sortByLikes(list) : sortByDate(list);
};

const renderPlaces = () => {
  const selected = placeSelect.value;
  const places = [...new Set(album.photos.map((p) => p.place))].toSorted();
  placeSelect.replaceChildren(new Option('Бүх газар', ''), ...places.map((p) => new Option(p, p)));
  placeSelect.value = selected;
};

// Like: нэг listener (event delegation)
gallery.addEventListener('click', (e) => {
  const button = e.target.closest('.like');
  if (!button) return;
  const id = Number(button.dataset.id);
  album.like(id);
  renderCards(currentList());
  gallery.querySelector(`.like[data-id="${id}"]`)?.focus();
});

// Шүүлтүүр
document.getElementById('filters').addEventListener('input', () => renderCards(currentList()));
document.getElementById('filters').addEventListener('submit', (e) => e.preventDefault());

// Нэмэх form: Лаб 9-ийн validateName-ийг дахин ашиглана
const validateDate = (value) => ({
  valid: value !== '',
  message: value !== '' ? '' : 'Огноо сонгоно уу.'
});
const addForm = document.getElementById('add-form');
const rules = { title: validateName, 'new-place': validateName, date: validateDate };

addForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const checks = Object.entries(rules).map(([id, validate]) => {
    const { valid, message } = validate(document.getElementById(id).value);
    document.getElementById(`${id}-error`).textContent = message;
    return valid;
  });
  if (checks.includes(false)) return;
  const value = (id) => document.getElementById(id).value.trim();
  album.add({ title: value('title'), place: value('new-place'), date: value('date'), src: value('image') });
  addForm.reset();
  renderPlaces();
  renderCards(currentList());
});

renderPlaces();
renderCards(currentList());
