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
