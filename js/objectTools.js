// Даалгавар 3: spread, destructuring, rest. Оролт өөрчлөгдөхгүй.
const updateTitle = (photo, title) => ({ ...photo, title });

const addLike = ({ likes, ...rest }) => ({ ...rest, likes: likes + 1 });

const addTag = (photo, tag) => ({ ...photo, tags: [...new Set([...photo.tags, tag])] });

const removeKey = (obj, key) => {
  const { [key]: removed, ...rest } = obj;
  return rest;
};

// overrides-ийн утга давуу
const mergePhoto = (photo, overrides) => ({ ...photo, ...overrides });

const describe = ({ title, place = 'тодорхойгүй', likes = 0 }) => `${title} (${place}) ♥ ${likes}`;

const splitFirst = ([first, ...others]) => ({ first, others });

// Нэмэлт: Object.groupBy (Chrome 117+, Firefox 119+, Safari 17.4+)
const groupByPlace = (photos) => Object.groupBy(photos, ({ place }) => place);
