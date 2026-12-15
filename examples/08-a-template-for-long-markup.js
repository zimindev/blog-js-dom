const template = document.querySelector('#card-template');
const copy = template.content.cloneNode(true);
copy.querySelector('.card__title').textContent = 'From a template';
cards.append(copy);
