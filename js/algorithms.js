// Даалгавар 2: 8 алгоритм (бэлэн Math.max, reverse г.м. функц хэрэглээгүй)

// 1-ээс n хүртэлх тооны нийлбэр
function sumTo(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) sum += i;
  return sum;
}

// n! (сөрөг эсвэл бутархай тоонд NaN)
function factorial(n) {
  if (n < 0 || n % 1 !== 0) return NaN;
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

// Анхны тоо эсэх: √n хүртэл хуваагч хайна
function isPrime(n) {
  if (n < 2 || n % 1 !== 0) return false;
  for (let i = 2; i * i <= n; i++) {
    if (n % i === 0) return false;
  }
  return true;
}

// 1..n: 3-т хуваагдвал Fizz, 5-д Buzz, хоёуланд нь FizzBuzz
function fizzBuzz(n) {
  const result = [];
  for (let i = 1; i <= n; i++) {
    let item = i;
    if (i % 15 === 0) item = 'FizzBuzz';
    else if (i % 3 === 0) item = 'Fizz';
    else if (i % 5 === 0) item = 'Buzz';
    result[result.length] = item;
  }
  return result;
}

// Эгшгийн тоо (кирилл ба латин)
function countVowels(text) {
  const vowels = 'аэиоуөүяеёюыАЭИОУӨҮЯЕЁЮЫaeiouAEIOU';
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    for (let j = 0; j < vowels.length; j++) {
      if (text[i] === vowels[j]) {
        count++;
        break;
      }
    }
  }
  return count;
}

// Палиндром эсэх: хоёр захаас нь харьцуулна (том жижиг үсэг, зай тооцохгүй)
function isPalindrome(text) {
  const s = text.toLowerCase();
  let left = 0;
  let right = s.length - 1;
  while (left < right) {
    if (s[left] === ' ') left++;
    else if (s[right] === ' ') right--;
    else if (s[left] !== s[right]) return false;
    else {
      left++;
      right--;
    }
  }
  return true;
}

// Массивын хамгийн их элемент (хоосон бол undefined)
function maxOf(numbers) {
  let max = numbers[0];
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) max = numbers[i];
  }
  return max;
}

// Бүхэл тооны цифрүүдийн нийлбэр
function digitSum(n) {
  if (n < 0) n = -n;
  let sum = 0;
  while (n > 0) {
    const digit = n % 10;
    sum += digit;
    n = (n - digit) / 10;
  }
  return sum;
}

// Console дээр шалгах
console.table({
  'sumTo(100)': sumTo(100),
  'factorial(5)': factorial(5),
  'isPrime(17)': isPrime(17),
  'fizzBuzz(15)': fizzBuzz(15).join(', '),
  'countVowels("Монгол")': countVowels('Монгол'),
  'isPalindrome("Анна")': isPalindrome('Анна'),
  'maxOf([3, 9, 2])': maxOf([3, 9, 2]),
  'digitSum(2026)': digitSum(2026)
});
