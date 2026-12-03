// Даалгавар 1: arrow функцүүд

// n-ийг [min, max] завсарт барина
const clamp = (n, min, max) => (n < min ? min : n > max ? max : n);

// Дундаж (rest параметр). Аргументгүй бол 0
const average = (...nums) =>
  nums.length === 0 ? 0 : nums.reduce((sum, n) => sum + n, 0) / nums.length;

// Анхдагч параметр
const greet = (name = 'Зочин') => `Сайн байна уу, ${name}!`;

// Closure: дуудах бүрт тоолуур 1-ээр нэмэгдэнэ
const makeCounter = (start = 0) => {
  let count = start;
  return () => ++count;
};

// fn-ийг x дээр n удаа дараалан хэрэглэнэ
const applyN = (fn, n, x) => (n <= 0 ? x : applyN(fn, n - 1, fn(x)));

// compose(f, g)(x) = f(g(x))
const compose = (f, g) => (x) => f(g(x));
