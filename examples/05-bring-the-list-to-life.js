const cards = document.querySelector('.cards');

document.querySelector('#add').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  cards.append(createCard(form.elements.title.value));
  form.reset();
});

cards.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;

  if (button.dataset.action === 'remove') {
    button.closest('.card').remove();
  } else {
    const likes = Number(button.textContent.slice(2)) + 1;
    button.textContent = '♥ ' + likes;
  }
});
