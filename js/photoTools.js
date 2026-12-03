// Даалгавар 2: массивын аргууд. for/while байхгүй, оролтын массив өөрчлөгдөхгүй.
const getTitles = (photos) => photos.map((p) => p.title);

const filterByPlace = (photos, place) => photos.filter((p) => p.place === place);

const filterByTag = (photos, tag) => photos.filter((p) => p.tags.includes(tag));

// Том жижиг үсэг ялгахгүй; хоосон эсвэл зөвхөн зайтай хайлт бүгдийг буцаана
const searchByTitle = (photos, query) => {
  const q = query.trim().toLowerCase();
  return photos.filter((p) => p.title.toLowerCase().includes(q));
};

const sortByLikes = (photos) => photos.toSorted((a, b) => b.likes - a.likes);

// Шинэ нь эхэндээ (YYYY-MM-DD мөрийг шууд харьцуулна)
const sortByDate = (photos) => photos.toSorted((a, b) => b.date.localeCompare(a.date));

const topN = (photos, n) => sortByLikes(photos).slice(0, Math.max(n, 0));

const allTags = (photos) => [...new Set(photos.flatMap((p) => p.tags))].toSorted();
