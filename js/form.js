// Даалгавар 4: validation функцүүдийг form-той холбох (Bootstrap, Tailwind хоёуланд)
const feedbackForm = document.getElementById('feedback-form');
const successText = document.getElementById('success');
const rules = {
  name: validateName,
  email: validateEmail,
  password: validatePassword,
  message: validateMessage
};

function checkField(id) {
  const field = document.getElementById(id);
  const check = rules[id](field.value);
  field.classList.toggle('is-invalid', !check.valid);   // Bootstrap
  field.classList.toggle('is-valid', check.valid);
  field.toggleAttribute('data-invalid', !check.valid);  // Tailwind
  field.setAttribute('aria-invalid', String(!check.valid));
  document.getElementById(id + '-error').textContent = check.message;
  return check.valid;
}

for (const id in rules) {
  const field = document.getElementById(id);
  // Талбараас гарахад шалгана; алдаатай талбарыг бичих явцад дахин шалгана
  field.addEventListener('blur', () => checkField(id));
  field.addEventListener('input', () => {
    successText.textContent = '';
    if (field.getAttribute('aria-invalid') === 'true') checkField(id);
  });
}

feedbackForm.addEventListener('submit', (e) => {
  e.preventDefault();
  let firstBad = null;
  for (const id in rules) {
    if (!checkField(id) && !firstBad) firstBad = document.getElementById(id);
  }
  if (firstBad) {
    successText.textContent = '';
    firstBad.focus();
    return;
  }
  const name = document.getElementById('name').value.trim();
  feedbackForm.reset();
  for (const id in rules) {
    const field = document.getElementById(id);
    field.classList.remove('is-valid');
    field.removeAttribute('aria-invalid');
  }
  successText.textContent = 'Баярлалаа, ' + name + '! Санал хүсэлт амжилттай шалгагдлаа.';
});
