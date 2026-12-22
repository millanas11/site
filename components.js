const NAV = [['about.html', 'О нас'], ['menu.html', 'Меню'], ['contacts.html', 'Контакты']];
const current = location.pathname.split('/').pop() || 'index.html';
const logo = '<a class="logo" href="index.html"><img src="img/logo.png" alt="CoffeAndGo"></a>';

document.querySelector('[data-component="header"]').innerHTML = `<div class="container">${logo}
  <nav class="nav">${NAV.map(([url, name]) => `<a href="${url}"${url === current ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</nav></div>`;

document.querySelector('[data-component="footer"]').innerHTML = `<div class="container">${logo}
  <div class="social">${['instagram', 'twitter', 'telegram'].map(n => `<a class="social__${n}" href="#" aria-label="${n}"><img src="img/${n}.svg" alt=""></a>`).join('')}</div>
  <address>г.Минск,&nbsp; Проспект Дзержинского 11</address></div>`;

const drink = ([img, name, price]) => `<article class="card"><img src="img/${img}.png" alt="${name}"><h3>${name}</h3><p>${price}</p><button type="button">Заказать</button></article>`;
const pastry = ([img, name, price]) => `<article class="pastry"><img src="img/${img}.png" alt="${name}"><span class="pastry__price">${price}</span><h3 class="pastry__name">${name}</h3></article>`;
const fresh = img => `<article class="fresh"><img src="img/${img}.png" alt="Летний напиток"><button type="button">заказать</button></article>`;

const CARDS = {
  hits: [['bumble', 'Айс-бамбл', '10Б'], ['latte', 'Айс-латте', '11Б'], ['matcha', 'Айс-матча', '13.50Б'], ['lemonade', 'Персиковый лимонад', '11.50Б']].map(drink),
  bakery: [['croissant', 'Круассан с малиновой начинкой (100 гр)', '9.9Б'], ['ring', 'Творожное кольцо с ягодами (75гр)', '11Б'], ['puff', 'Слойка с яблоком (55гр)', '11Б'], ['bun', 'Сладкая медовая булочка (50гр)', '7Б']].map(pastry),
  drinks: ['drink-1', 'drink-2', 'drink-3', 'drink-4'].map(fresh)
};
document.querySelectorAll('[data-cards]').forEach(box => {
  box.innerHTML = CARDS[box.dataset.cards].map(card => `<div class="swiper-slide">${card}</div>`).join('');
});
