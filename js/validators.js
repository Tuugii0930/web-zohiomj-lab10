// Даалгавар 3: validation функцүүд. Бүгд { valid, message } буцаана.
function result(message) {
  return { valid: message === '', message: message };
}

function validateName(value) {
  const name = value.trim();
  if (name === '') return result('Нэрээ оруулна уу.');
  if (name.length < 2 || name.length > 50) return result('Нэр 2–50 тэмдэгт байна.');
  if (/\d/.test(name)) return result('Нэр тоо агуулж болохгүй.');
  return result('');
}

function validateEmail(value) {
  if (value === '') return result('И-мэйл хаягаа оруулна уу.');
  if (/\s/.test(value)) return result('И-мэйл зай агуулж болохгүй.');
  // нэр @ домэйн . өргөтгөл
  if (!/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/.test(value)) return result('Хэлбэр буруу байна (нэр@домэйн.mn).');
  return result('');
}

function validatePassword(value) {
  if (value.length < 8) return result('Нууц үг дор хаяж 8 тэмдэгт байна.');
  if (/\s/.test(value)) return result('Нууц үг хоосон зай агуулж болохгүй.');
  if (!/[A-Za-zА-Яа-яЁёӨөҮү]/.test(value)) return result('Нууц үг үсэг агуулна.');
  if (!/\d/.test(value)) return result('Нууц үг тоо агуулна.');
  return result('');
}

function validateMessage(value) {
  const text = value.trim();
  if (text.length < 10 || text.length > 500) {
    return result('Санал хүсэлт 10–500 тэмдэгт байна (одоо ' + text.length + ').');
  }
  return result('');
}
