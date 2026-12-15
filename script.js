function createCard(text) {
  const card = document.createElement('li');
  card.className = 'card';

  const title = document.createElement('span');
  title.className = 'card__title';
  title.textContent = text;

  const like = document.createElement('button');
  like.type = 'button';
  like.dataset.action = 'like';
  like.textContent = '♥ 0';

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.dataset.action = 'remove';
  remove.ariaLabel = 'Remove';
  remove.textContent = '✕';

  card.append(title, like, remove);
  return card;
}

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
