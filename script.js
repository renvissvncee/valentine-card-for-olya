const pages = document.querySelectorAll('.page');
let current = 0;

pages.forEach((page, index) => {
  page.addEventListener('click', () => {
    if (index === current && current < pages.length - 1) {
      page.classList.remove('active');
      current++;
      pages[current].classList.add('active');
    }
  });
});
