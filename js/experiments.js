// Даалгавар 1: хувьсагч, төрөл, хөрвүүлэлтийн туршилт (F12 → Console)
const city = 'Улаанбаатар';      // const: дахин утга оноохгүй
let photoCount = 6;              // let: утга нь өөрчлөгдөж болно
const isPublic = true;
let author;                      // утга оноогоогүй → undefined
const cover = null;
const photo = { id: 1, title: 'Алтайн нуруу' };
const tags = ['уул', 'гол'];

const samples = { city, photoCount, isPublic, author, cover, photo, tags };
const rows = [];
for (const key in samples) {
  rows.push({ 'хувьсагч': key, 'утга': JSON.stringify(samples[key]), 'typeof': typeof samples[key] });
}
console.table(rows);             // null → "object", массив → "object"

// Төрөл хөрвүүлэлт
console.table([
  { 'илэрхийлэл': '"5" + 3',       'үр дүн': '5' + 3,        'typeof': typeof ('5' + 3) },
  { 'илэрхийлэл': '"5" - 3',       'үр дүн': '5' - 3,        'typeof': typeof ('5' - 3) },
  { 'илэрхийлэл': 'Number("12")',  'үр дүн': Number('12'),   'typeof': typeof Number('12') },
  { 'илэрхийлэл': 'Number("12a")', 'үр дүн': Number('12a'),  'typeof': typeof Number('12a') },
  { 'илэрхийлэл': 'String(42)',    'үр дүн': String(42),     'typeof': typeof String(42) },
  { 'илэрхийлэл': 'Boolean("")',   'үр дүн': Boolean(''),    'typeof': typeof Boolean('') },
  { 'илэрхийлэл': '1 == "1"',      'үр дүн': 1 == '1',       'typeof': 'boolean' },
  { 'илэрхийлэл': '1 === "1"',     'үр дүн': 1 === '1',      'typeof': 'boolean' }
]);

// 0.1 + 0.2: бутархай тоо хоёртын системд яг дүрслэгддэггүй
const sum = 0.1 + 0.2;
console.log('0.1 + 0.2 =', sum);                                           // 0.30000000000000004
console.log('0.1 + 0.2 === 0.3 →', sum === 0.3);                           // false
console.log('EPSILON-оор харьцуулах →', Math.abs(sum - 0.3) < Number.EPSILON); // true
console.log('toFixed(2) →', sum.toFixed(2));                               // "0.30"
