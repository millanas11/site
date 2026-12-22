// пагинация
const desktop = window.matchMedia('(min-width: 1200px)');

document.querySelectorAll('.slider').forEach(el => {
  const wrapper = el.querySelector('.swiper-wrapper');
  const cards = [...wrapper.children];
  let swiper;

  const init = () => {
    swiper?.destroy(true, true);
    // на десктопе нужны копии карточек, чтобы было что листать
    const copies = desktop.matches ? cards.map(card => card.cloneNode(true)) : [];
    wrapper.replaceChildren(...cards, ...copies);

    swiper = new Swiper(el, {
      spaceBetween: 10,
      breakpoints: {
        600: { slidesPerView: 2 },
        900: { slidesPerView: 3 },
        1200: { slidesPerView: 4, slidesPerGroup: 4, spaceBetween: Number(el.dataset.gap) }
      },
      pagination: { el: el.querySelector('.swiper-pagination'), clickable: true }
    });
  };

  desktop.addEventListener('change', init);
  init();
});
