/* Fade sections in as they scroll into view. */
const sections = document.querySelectorAll('.reveal');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.01 }
  );

  sections.forEach((section, index) => {
    section.style.transitionDelay = `${Math.min(index * 80, 280)}ms`;
    if (section.offsetHeight > window.innerHeight * 3) {
      section.classList.add('is-visible');
      return;
    }
    observer.observe(section);
  });
} else {
  sections.forEach((section) => section.classList.add('is-visible'));
}

/* Looping clips only play while on screen (saves CPU and bandwidth). */
const loops = document.querySelectorAll('video[data-autoplay]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!reduceMotion && 'IntersectionObserver' in window) {
  const videoObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (entry.isIntersecting) {
          const playing = video.play();
          if (playing && playing.catch) playing.catch(() => {});
        } else {
          video.pause();
        }
      });
    },
    { threshold: 0.25 }
  );
  loops.forEach((video) => videoObserver.observe(video));
} else {
  loops.forEach((video) => video.setAttribute('controls', ''));
}

/* Copy BibTeX. */
const copyBibtexButton = document.querySelector('#copyBibtex');
const bibtex = document.querySelector('#bibtex');

if (copyBibtexButton && bibtex) {
  copyBibtexButton.addEventListener('click', async () => {
    const label = copyBibtexButton.querySelector('span') || copyBibtexButton;
    const reset = () => setTimeout(() => { label.textContent = 'Copy BibTeX'; }, 1200);
    try {
      await navigator.clipboard.writeText(bibtex.innerText.trim());
      label.textContent = 'Copied';
    } catch {
      label.textContent = 'Copy failed';
    }
    reset();
  });
}
