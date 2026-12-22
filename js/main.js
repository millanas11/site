// Swiper только в адаптиве; на 1200px+ карточки стоят как в макете, точки рисуются отдельно
const adaptive = window.matchMedia('(max-width: 1199px)');
const sliders = new Map();

// на десктопе листаем ряд по кругу: в конец добавляются копии первых карточек
function resetRow(el) {
  el.querySelectorAll('.slide-clone').forEach(clone => clone.remove());
  el.querySelector('.swiper-wrapper').style.transform = '';
  el.querySelectorAll('.swiper-slide').forEach(slide => slide.removeAttribute('style'));
}

function renderDesktopDots(el) {
  resetRow(el);
  const box = el.querySelector('.swiper-pagination');
  const active = 'swiper-pagination-bullet-active';
  const wrapper = el.querySelector('.swiper-wrapper');
  const slides = [...wrapper.children];
  // копии повторяют размеры и отступы оригиналов из макета
  const sizes = slides.map(slide => {
    const { width, marginTop, marginRight } = getComputedStyle(slide);
    return { width, marginTop, marginRight };
  });
  // у последней карточки нет отступа, перед копиями он нужен
  if (parseFloat(sizes.at(-1).marginRight) === 0) sizes.at(-1).marginRight = sizes.at(-2).marginRight;
  slides.forEach((slide, i) => Object.assign(slide.style, sizes[i], { flexShrink: 0 }));
  slides.slice(0, -1).forEach(slide => {
    const clone = slide.cloneNode(true);
    clone.classList.add('slide-clone');
    wrapper.append(clone);
  });

  box.innerHTML = slides.map(() => '<span class="swiper-pagination-bullet"></span>').join('');
  box.firstElementChild?.classList.add(active);
  box.onclick = event => {
    if (adaptive.matches || !event.target.matches('.swiper-pagination-bullet')) return;
    box.querySelector('.' + active)?.classList.remove(active);
    event.target.classList.add(active);
    const index = [...box.children].indexOf(event.target);
    wrapper.style.transform = `translateX(${slides[0].offsetLeft - wrapper.children[index].offsetLeft}px)`;
  };
}

function toggleSliders() {
  if (!adaptive.matches) {
    document.querySelectorAll('.slider').forEach(el => {
      sliders.get(el)?.destroy(true, true);
      sliders.delete(el);
      renderDesktopDots(el);
    });
    return;
  }
  if (typeof Swiper === 'undefined') return;
  document.querySelectorAll('.slider').forEach(el => {
    if (!sliders.has(el)) {
      el.querySelector('.swiper-pagination').innerHTML = '';
      resetRow(el);
      sliders.set(el, new Swiper(el, {
        slidesPerView: 1,
        spaceBetween: 10,
        breakpoints: { 600: { slidesPerView: 2 }, 900: { slidesPerView: 3 } },
        pagination: { el: el.querySelector('.swiper-pagination'), clickable: true }
      }));
    }
  });
}
adaptive.addEventListener('change', toggleSliders);
toggleSliders();

document.querySelector('.form')?.addEventListener('submit', event => {
  event.preventDefault();
  location.href = '404.html';
  event.target.reset();
});
