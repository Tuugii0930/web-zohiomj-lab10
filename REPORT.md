# Лаб 9. JavaScript: зургийн цомог порталын form validation

Оюутан: Б.Төгөлдөр (B251870077)

| Файл | Агуулга |
|---|---|
| js/experiments.js | Хувьсагч, typeof, төрөл хөрвүүлэлт, 0.1 + 0.2 |
| js/algorithms.js | sumTo, factorial, isPrime, fizzBuzz, countVowels, isPalindrome, maxOf, digitSum |
| js/validators.js | validateName, validateEmail, validatePassword, validateMessage |
| js/form.js | Validation-ийг form-той холбосон (submit, blur, input) |

## Ажиглалт
- `typeof null` болон `typeof []` хоёулаа "object" буцаана.
- `"5" + 3` нь "53" (мөр залгана), `"5" - 3` нь 2 (тоо болгож хөрвүүлнэ).
- `0.1 + 0.2` нь 0.30000000000000004: IEEE 754 хоёртын бутархайн нарийвчлалаас болдог. Тиймээс `Number.EPSILON`-оор харьцуулна.
- Browser талын validation нь хэрэглэгчид туслах зориулалттай; бодит системд сервер дээр дахин шалгах ёстой.

# Лаб 10. Функц, массив, объект, class

- Хуудас: `album.html`, тест: `tests.html`.
- `structuredClone()` гүн хуулбар хийдэг тул `Album`-ийн private өгөгдөл гаднаас өөрчлөгдөхгүй.
- `toSorted()` нь `sort()`-оос ялгаатай нь эх массивыг өөрчлөхгүй.
- `Object.groupBy()` дэмжлэг (caniuse): Chrome 117+, Edge 117+, Firefox 119+, Safari 17.4+, дэлхийн хэмжээнд ойролцоогоор 94%. IE дэмжихгүй.
  Эх сурвалж: https://caniuse.com/mdn-javascript_builtins_object_groupby
- 5-р даалгавар (js/bugs.js): багшийн эхлэл файл байхгүй тул хийгээгүй.
