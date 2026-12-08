// Елементи сторінки
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
const themeBtn = document.getElementById('theme-btn');
const searchInput = document.getElementById('search-input');
const searchCount = document.getElementById('search-count');
const cardsBox = document.getElementById('cards');
const servings = document.getElementById('servings');
const portions = document.getElementById('portions');
const amounts = document.querySelectorAll('.amount');
const steps = document.querySelectorAll('.steps li');
const form = document.getElementById('add-form');
const newIng = document.getElementById('new-ing');
const list = document.getElementById('ing-list');
const msg = document.getElementById('msg');
const dialog = document.getElementById('recipe-dialog');
const dlgTitle = document.getElementById('dlg-title');
const dlgMeta = document.getElementById('dlg-meta');
const dlgIng = document.getElementById('dlg-ing');
const dlgSteps = document.getElementById('dlg-steps');
const BASE_PORTIONS = 4;

// Дані для пошуку рецептів
const recipes = [
  { title: 'Сирники з сиру', time: 30, level: 'Легко', tags: ['сніданок', 'сир'], current: true,
    ingredients: ['Сир кисломолочний — 500 г', 'Яйце — 1 шт.', 'Цукор — 2 ст. л.', 'Борошно — 4 ст. л.', 'Олія для смаження'],
    steps: ['Розімніть сир виделкою.', 'Додайте яйце, цукор і сіль, перемішайте.', 'Всипте борошно й замісіть тісто.', 'Сформуйте кружечки й обваляйте в борошні.', 'Смажте по 3 хвилини з кожного боку.'] },
  { title: 'Український борщ', time: 90, level: 'Середньо', tags: ['обід', 'суп'],
    ingredients: ['Буряк — 2 шт.', 'Капуста — 300 г', 'Картопля — 3 шт.', 'Морква і цибуля — по 1 шт.', 'М\'ясо на кістці — 500 г', 'Томатна паста — 2 ст. л.'],
    steps: ['Зваріть бульйон із м\'яса (близько 1 години).', 'Додайте нарізану картоплю й капусту.', 'Обсмажте цибулю, моркву та буряк з томатною пастою.', 'Додайте засмажку в бульйон і варіть 15 хвилин.', 'Подавайте зі сметаною та зеленню.'] },
  { title: 'Вареники з картоплею', time: 60, level: 'Середньо', tags: ['обід', 'тісто'],
    ingredients: ['Борошно — 400 г', 'Вода тепла — 200 мл', 'Картопля — 600 г', 'Цибуля — 1 шт.', 'Сіль, олія'],
    steps: ['Замісіть тісто з борошна, води й солі, дайте відпочити.', 'Зваріть картоплю, зімніть у пюре з обсмаженою цибулею.', 'Розкачайте тісто й виріжте кружечки.', 'Покладіть начинку та защипніть краї.', 'Варіть у киплячій воді 5 хвилин після спливання.'] },
  { title: 'Деруни', time: 40, level: 'Легко', tags: ['сніданок', 'картопля'],
    ingredients: ['Картопля — 600 г', 'Цибуля — 1 шт.', 'Яйце — 1 шт.', 'Борошно — 2 ст. л.', 'Сіль, олія'],
    steps: ['Натріть картоплю та цибулю на тертці.', 'Злийте зайвий сік, додайте яйце, борошно й сіль.', 'Розігрійте олію на сковороді.', 'Викладайте масу ложкою й смажте по 3–4 хвилини з кожного боку.'] },
  { title: 'Налисники з сиром', time: 35, level: 'Легко', tags: ['десерт', 'сир'],
    ingredients: ['Молоко — 500 мл', 'Борошно — 200 г', 'Яйця — 2 шт.', 'Сир — 300 г', 'Цукор — 2 ст. л.'],
    steps: ['Змішайте молоко, яйця, борошно й щіпку солі.', 'Спечіть тонкі налисники на сковороді.', 'Змішайте сир із цукром.', 'Загорніть начинку в налисники й підсмажте з двох боків.'] },
  { title: 'Сирна запіканка', time: 50, level: 'Легко', tags: ['сніданок', 'сир'],
    ingredients: ['Сир — 500 г', 'Яйця — 2 шт.', 'Манка — 3 ст. л.', 'Цукор — 3 ст. л.', 'Ванільний цукор — 1 пак.'],
    steps: ['Змішайте сир, яйця, манку та цукор.', 'Залиште на 10 хвилин, щоб манка набубнявіла.', 'Викладіть у змащену форму.', 'Випікайте 35 хвилин при 180 °C.'] }
];

// 1. Мобільне меню (бургер)
function setMenu(open) {
  menu.classList.toggle('open', open);
  burger.setAttribute('aria-expanded', String(open));
  burger.innerHTML = open ? '&#10005;' : '&#9776;';
}
burger.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
menu.addEventListener('click', (e) => { if (e.target.tagName === 'A') setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

// 2. Перемикання теми
themeBtn.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  const dark = document.body.classList.contains('dark');
  themeBtn.textContent = dark ? 'Світла тема' : 'Темна тема';
  console.log('Темна тема:', dark);
});

// 3. Пошук рецептів: динамічне створення карток і відкриття рецепта
function fillList(box, items) {
  box.innerHTML = '';
  items.forEach((text) => {
    const li = document.createElement('li');
    li.textContent = text;
    box.append(li);
  });
}
function openRecipe(r) {
  dlgTitle.textContent = r.title;
  dlgMeta.textContent = `${r.time} хв · ${r.level}`;
  fillList(dlgIng, r.ingredients);
  fillList(dlgSteps, r.steps);
  dialog.showModal();
  console.log('Відкрито рецепт:', r.title);
}
document.getElementById('dlg-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
function renderCards(query) {
  const q = query.trim().toLowerCase();
  const found = recipes.filter((r) => (r.title + ' ' + r.tags.join(' ')).toLowerCase().includes(q));
  cardsBox.innerHTML = '';
  found.forEach((r) => {
    const card = document.createElement('article');
    card.className = 'card' + (r.current ? ' current' : '');
    const h3 = document.createElement('h3');
    h3.textContent = r.title;
    const p = document.createElement('p');
    p.textContent = `${r.time} хв · ${r.level}` + (r.current ? ' · цей рецепт нижче' : '');
    card.append(h3, p);
    r.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = tag;
      card.append(span);
    });
    const open = document.createElement('button');
    open.type = 'button';
    open.textContent = 'Відкрити рецепт';
    open.addEventListener('click', () => openRecipe(r));
    card.append(open);
    cardsBox.append(card);
  });
  searchCount.textContent = found.length ? `Знайдено рецептів: ${found.length}` : 'Нічого не знайдено. Спробуйте інше слово.';
  console.log('Пошук:', q, '→', found.length);
}
searchInput.addEventListener('input', () => renderCards(searchInput.value));
renderCards('');

// 4. Перерахунок інгредієнтів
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
});

// 5. Кроки приготування: click, mouseover, mouseout
steps.forEach((step, i) => {
  step.addEventListener('click', () => {
    step.classList.toggle('done');
    console.log(`Крок ${i + 1} виконано:`, step.classList.contains('done'));
  });
  step.addEventListener('mouseover', () => step.classList.add('active'));
  step.addEventListener('mouseout', () => step.classList.remove('active'));
});

// 6. Додавання власного інгредієнта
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
});
