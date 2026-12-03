const results = [];
const test = (name, fn) => {
  try { results.push({ name, ok: fn() === true }); }
  catch (error) { results.push({ name: `${name}: ${error.message}`, ok: false }); }
};
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const original = JSON.stringify(initialPhotos);

test('clamp', () => same([clamp(15, 0, 10), clamp(-1, 0, 10), clamp(5, 0, 10)], [10, 0, 5]));
test('average', () => average(2, 4, 6) === 4 && average() === 0);
test('greet', () => greet() === 'Сайн байна уу, Зочин!');
test('makeCounter', () => { const c = makeCounter(5); return c() === 6 && c() === 7; });
test('applyN', () => applyN((x) => x * 2, 3, 1) === 8);
test('compose', () => compose((x) => x + 1, (x) => x * 10)(2) === 21);

test('getTitles', () => getTitles(initialPhotos).length === 6);
test('filterByPlace', () => filterByPlace(initialPhotos, 'Алтай').length === 2);
test('filterByTag', () => filterByTag(initialPhotos, 'мал').length === 3);
test('searchByTitle', () => searchByTitle(initialPhotos, ' АЛТАЙ ')[0].id === 3);
test('sortByLikes', () => sortByLikes(initialPhotos)[0].id === 3);
test('sortByDate', () => sortByDate(initialPhotos)[0].id === 5);
test('topN', () => same(topN(initialPhotos, 2).map((p) => p.id), [3, 5]));
test('allTags давхардалгүй', () => allTags(initialPhotos).length === new Set(allTags(initialPhotos)).size);

const first = initialPhotos[0];
test('updateTitle', () => updateTitle(first, 'Шинэ').title === 'Шинэ');
test('addLike', () => addLike(first).likes === first.likes + 1);
test('addTag давхардуулахгүй', () => addTag(first, 'уул').tags.length === 2);
test('removeKey', () => !('likes' in removeKey(first, 'likes')));
test('mergePhoto', () => mergePhoto(first, { likes: 99 }).likes === 99);
test('describe', () => describe({ title: 'А' }) === 'А (тодорхойгүй) ♥ 0');
test('splitFirst', () => same(splitFirst([1, 2, 3]), { first: 1, others: [2, 3] }));
test('groupByPlace', () => groupByPlace(initialPhotos)['Алтай'].length === 2);

test('Album.photos гүн хуулбар', () => { const a = new Album(initialPhotos); a.photos[0].tags.push('x'); return a.photos[0].tags.length === 2; });
test('Album.add', () => { const p = new Album(initialPhotos).add({ title: 'Шинэ' }); return p.id === 7 && p.likes === 0 && same(p.tags, []); });
test('Album.remove', () => { const a = new Album(initialPhotos); return a.remove(1) && !a.remove(1) && a.size === 5; });
test('Album JSON', () => { const a = new Album(initialPhotos); return same(Album.from(JSON.stringify(a)).photos, a.photos); });
test('FeaturedAlbum', () => { const a = new FeaturedAlbum(initialPhotos); for (let i = 0; i < 20; i++) a.like(4); return a.featured[0].id === 4 && a.featured.length === 3; });

// Өөрийн нэмсэн тестүүд
test('хоосон массив', () => same(sortByLikes([]), []) && same(allTags([]), []) && new Album().size === 0);
test('хоосон цомогт эхний id = 1', () => new Album().add({ title: 'А' }).id === 1);
test('давхардсан like хоёуланг тоолно', () => { const a = new Album(initialPhotos); a.like(1); a.like(1); return a.find(1).likes === 7; });
test('зөвхөн зайтай хайлт бүгдийг буцаана', () => searchByTitle(initialPhotos, '   ').length === 6);
test('байхгүй id', () => { const a = new Album(); return a.find(9) === undefined && a.like(9) === false; });
test('оролт өөрчлөгдөөгүй', () => JSON.stringify(initialPhotos) === original);

const passed = results.filter((r) => r.ok).length;
document.getElementById('summary').textContent = `${passed} / ${results.length} тест давсан`;
document.getElementById('results').append(...results.map((r) =>
  Object.assign(document.createElement('li'), { textContent: `${r.ok ? '✅' : '❌'} ${r.name}` })));
