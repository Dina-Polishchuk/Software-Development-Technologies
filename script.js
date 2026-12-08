// Елементи сторінки
const themeBtn = document.getElementById('theme-btn');
const servings = document.getElementById('servings');
const portions = document.getElementById('portions');
const amounts = document.querySelectorAll('.amount');
const steps = document.querySelectorAll('.steps li');
const form = document.getElementById('add-form');
const newIng = document.getElementById('new-ing');
const list = document.getElementById('ing-list');
const msg = document.getElementById('msg');
const BASE_PORTIONS = 4;

// 1. Зміна стилів: перемикання теми
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const dark = document.body.classList.contains('dark');
  themeBtn.textContent = dark ? 'Світла тема' : 'Темна тема';
  console.log('Темна тема:', dark);
});

// 2. Подія input: перерахунок інгредієнтів
servings.addEventListener('input', () => {
  const n = Number(servings.value);
  if (!Number.isFinite(n) || n < 1) {
    console.warn('Некоректна кількість порцій:', servings.value);
    return;
  }
  amounts.forEach((el) => {
    const value = (Number(el.dataset.base) * n) / BASE_PORTIONS;
    el.textContent = Math.round(value * 10) / 10;
  });
  portions.textContent = n;
  console.log('Порцій:', n);
});

// 3. Події click та mouseover/mouseout для кроків
steps.forEach((step, i) => {
  step.addEventListener('click', () => {
    step.classList.toggle('done');
    console.log(`Крок ${i + 1} виконано:`, step.classList.contains('done'));
  });
  step.addEventListener('mouseover', () => step.classList.add('active'));
  step.addEventListener('mouseout', () => step.classList.remove('active'));
});

// 4. Динамічне створення елемента
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const text = newIng.value.trim();
  if (text === '') {
    msg.textContent = 'Введіть назву інгредієнта.';
    console.error('Порожнє поле інгредієнта');
    return;
  }
  const li = document.createElement('li');
  li.textContent = text;
  list.appendChild(li);
  msg.textContent = `Додано: ${text}`;
  newIng.value = '';
  console.log('Кількість інгредієнтів:', list.children.length);
});
