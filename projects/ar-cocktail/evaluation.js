// Progressive enhancement: each chart remains a normal image link without JS.
const links = [...document.querySelectorAll('[data-eval-chart]')];
const dialog = document.querySelector('#evaluation-lightbox');
if (dialog && typeof dialog.showModal === 'function') {
  const title = dialog.querySelector('#evaluation-lightbox-title');
  const caption = dialog.querySelector('.eval-lightbox-caption');
  const count = dialog.querySelector('[data-chart-count]');
  const image = dialog.querySelector('.eval-lightbox-image');
  const viewport = dialog.querySelector('.eval-lightbox-viewport');
  const close = dialog.querySelector('[data-chart-close]');
  let index = 0;
  let opener;
  function resetViewport() {
    viewport.scrollTop = viewport.scrollLeft = 0;
  }
  function display(next) {
    index = (next + links.length) % links.length;
    const link = links[index];
    image.src = link.getAttribute('href');
    image.alt = link.querySelector('img').alt;
    title.textContent = link.dataset.title;
    caption.textContent = link.dataset.caption;
    count.textContent = `${index + 1} / ${links.length}`;
    resetViewport();
  }
  links.forEach((link, next) => link.addEventListener('click', event => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    display(next);
    dialog.showModal();
    document.documentElement.classList.add('eval-lightbox-open');
    close.focus();
  }));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) {
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  }});
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('eval-lightbox-open');
    resetViewport();
    opener?.focus({preventScroll: true});
  });
  dialog.querySelector('[data-chart-prev]').addEventListener('click', () => display(index - 1));
  dialog.querySelector('[data-chart-next]').addEventListener('click', () => display(index + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); display(index - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); display(index + 1); }
  });
}
