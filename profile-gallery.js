// Add another figure to each profile gallery to enable manual navigation.
document.querySelectorAll('.profile-gallery').forEach(function setupProfileGallery(gallery) {
  const slides = gallery.querySelectorAll('figure');
  if (!slides.length || gallery.querySelector('.photo-viewer img')) return;

  const controls = gallery.querySelector('.photo-controls');
  const viewer = gallery.querySelector('.photo-viewer');
  const enlarged = new Image();
  let current = 0;

  function updateViewer() {
    const slide = slides[current];
    enlarged.alt = slide.querySelector('img').alt;
    enlarged.src = slide.querySelector('.profile-photo').href;
  }

  if (typeof viewer.showModal === 'function') {
    viewer.append(enlarged);
    gallery.addEventListener('click', (event) => {
      if (!event.target.closest('.profile-photo') || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      updateViewer();
      viewer.showModal();
    });
    viewer.addEventListener('click', () => viewer.close());
  }

  if (slides.length < 2) return;
  const [previous, next] = controls.querySelectorAll('button');
  const count = controls.querySelector('span');

  function move(step) {
    const refocus = slides[current].contains(document.activeElement);
    slides[current].hidden = true;
    current = (current + step + slides.length) % slides.length;
    slides[current].hidden = false;
    count.textContent = (current + 1) + ' / ' + slides.length;
    if (viewer.open) updateViewer();
    else if (refocus) slides[current].querySelector('.profile-photo').focus({preventScroll: true});
  }

  slides.forEach((slide, index) => { slide.hidden = index !== 0; });
  controls.hidden = false;
  count.textContent = '1 / ' + slides.length;
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  gallery.addEventListener('keydown', navigate);

  function navigate(event) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    move(event.key === 'ArrowLeft' ? -1 : 1);
  }
});
