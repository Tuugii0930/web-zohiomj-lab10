// Даалгавар 4: class Album. Зургууд private; гадагш зөвхөн гүн хуулбар гарна.
class Album {
  #photos;

  constructor(photos = []) {
    this.#photos = structuredClone(photos);
  }

  get size() {
    return this.#photos.length;
  }

  get photos() {
    return structuredClone(this.#photos);
  }

  find(id) {
    return structuredClone(this.#photos.find((p) => p.id === id));
  }

  add(photo) {
    const copy = structuredClone(photo);
    if (copy.id === undefined) copy.id = Math.max(0, ...this.#photos.map((p) => p.id)) + 1;
    else if (this.#photos.some((p) => p.id === copy.id)) throw new Error('id давхардсан: ' + copy.id);
    copy.likes ??= 0;
    copy.tags ??= [];
    this.#photos.push(copy);
    return structuredClone(copy);
  }

  remove(id) {
    const before = this.#photos.length;
    this.#photos = this.#photos.filter((p) => p.id !== id);
    return this.#photos.length < before;
  }

  like(id) {
    const photo = this.#photos.find((p) => p.id === id);
    if (!photo) return false;
    photo.likes += 1;
    return true;
  }

  toJSON() {
    return { photos: this.photos };
  }

  static from(json) {
    const data = typeof json === 'string' ? JSON.parse(json) : json;
    return new this(data.photos);
  }
}

// Нэмэлт: хамгийн олон like-тай 3 зургийг автоматаар онцолно
class FeaturedAlbum extends Album {
  #featured = [];

  constructor(photos) {
    super(photos);
    this.#update();
  }

  #update() {
    this.#featured = this.photos.toSorted((a, b) => b.likes - a.likes).slice(0, 3).map((p) => p.id);
  }

  get featured() {
    return this.#featured.map((id) => this.find(id));
  }

  add(photo) {
    const added = super.add(photo);
    this.#update();
    return added;
  }

  remove(id) {
    const removed = super.remove(id);
    this.#update();
    return removed;
  }

  like(id) {
    const liked = super.like(id);
    this.#update();
    return liked;
  }
}
