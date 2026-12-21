const compact = window.matchMedia('(max-width:800px)');
const directory = document.getElementById('chapter-directory');
let reading = false;

function sizeDirectory() {
  directory.open = !compact.matches || !reading;
}

compact.addEventListener('change', sizeDirectory);

export function setReadingDirectory(hasSelection) {
  reading = hasSelection;
  sizeDirectory();
  const switcher = document.querySelector('.work-switch');
  if (switcher) switcher.open = false;
}

// On phones the directory, edition links and tools precede the text.
// Keep the chapter heading visible when opening a chapter without an anchor.
export function showChapterStart() {
  if (compact.matches) document.getElementById('corpus-content').scrollIntoView();
  else window.scrollTo(0,0);
}
