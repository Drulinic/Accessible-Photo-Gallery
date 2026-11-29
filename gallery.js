const stage = document.querySelector('#stage');
const preview = document.querySelector('#preview');
const hint = document.querySelector('#hint');
const tiles = [...document.querySelectorAll('.tile')];

function clearPreview() {
  preview.removeAttribute('src');
  preview.alt = '';
  preview.classList.remove('visible');
  hint.hidden = false;
  stage.setAttribute('aria-label', 'Main image preview. Press Tab for images');
}

function showImage(tile, index) {
  const image = tile.querySelector('img');
  preview.src = image.src;
  preview.alt = tile.getAttribute('aria-label');
  preview.classList.add('visible');
  hint.hidden = true;
  stage.setAttribute('aria-label', `${tile.getAttribute('aria-label')} preview`);
}

stage.addEventListener('focus', clearPreview);
tiles.forEach((tile, index) => {
  tile.addEventListener('focus', () => showImage(tile, index));
  tile.addEventListener('click', () => showImage(tile, index));
  tile.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      showImage(tile, index);
    }
  });
});

// Tab from the sixth image continues normally and resets the preview to its empty state.
tiles.at(-1).addEventListener('keydown', event => {
  if (event.key === 'Tab' && !event.shiftKey) clearPreview();
});
