const desk = document.querySelector('.desk');
const criteria = desk.querySelectorAll('button[data-k]');

function show(button) {
  desk.dataset.focus = button.dataset.k;
  criteria.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
}

criteria.forEach((button) => button.addEventListener('click', () => show(button)));
document.documentElement.classList.add('js');
