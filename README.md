# JavaScript DOM: Find, Create and Change Elements 🌳

![JavaScript DOM: Find, Create and Change Elements](cover.png)

> How to find elements, change text, classes and styles, create and remove nodes safely, and why innerHTML can be dangerous.

📖 Read on the blog: [blog.zimin.dev/javascript-dom-find-create-change-elements](https://blog.zimin.dev/javascript-dom-find-create-change-elements/)

▶️ Live demo: [zimindev.github.io/blog-js-dom](https://zimindev.github.io/blog-js-dom/)

Hi, friends! The DOM is a live tree of the page. You change the tree, and the browser immediately redraws the screen. All the interactivity of sites stands on this.

```html
<form id="add">
  <input name="title" placeholder="A new card" aria-label="Card title" required>
  <button>Add</button>
</form>

<ul class="cards">
  <li class="card">
    <span class="card__title">The first card</span>
    <button type="button" data-action="like">♥ 0</button>
    <button type="button" data-action="remove" aria-label="Remove">✕</button>
  </li>
</ul>
```

## Find

```javascript
document.querySelector('.card');       // the first one by a CSS selector, or null
document.querySelectorAll('.card');    // all of them
document.getElementById('add');        // by id

const card = document.querySelector('.card');
card.querySelector('button');   // only inside the card
card.closest('ul');             // the nearest parent
card.children;                  // the child elements
card.nextElementSibling;        // the neighbour
```

`querySelectorAll` returns not an array but a NodeList. You can use `forEach` and `for...of` with it, and for `map` write `[...list].map()`.

## Change

```javascript
title.textContent = 'New text';      // text
link.href = '/blog/';                // a property
image.setAttribute('alt', 'A cat');  // an attribute
input.value = '';                    // the value of a field

card.classList.add('is-active');
card.classList.remove('is-active');
card.classList.toggle('is-active');
card.classList.toggle('is-big', count > 10); // by a condition

card.style.setProperty('--progress', '70%'); // a CSS variable
card.dataset.id = '15';                      // data-id="15"
```

It is better to switch classes than to write styles from JavaScript: then the whole design stays in the CSS.

## Create and insert

```javascript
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
```

- `append` and `prepend`: to the end or the beginning of the parent.
- `before` and `after`: next to the element.
- `replaceWith`: instead of the element.
- `remove`: delete.

## Bring the list to life

```javascript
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
```

There is one click handler for the whole list, so it also works for the cards that will be added later.

## innerHTML: convenient but dangerous

```javascript
// a visitor wrote <img src=x onerror="stealCookies()">
comment.innerHTML = text;    // the code of the attacker will run
comment.textContent = text;  // it will be just text
```

This attack is called XSS. Use `innerHTML` only for markup that you wrote yourself.

## A template for long markup

```html
<template id="card-template">
  <li class="card"><span class="card__title"></span></li>
</template>
```

```javascript
const template = document.querySelector('#card-template');
const copy = template.content.cloneNode(true);
copy.querySelector('.card__title').textContent = 'From a template';
cards.append(copy);
```

## Many elements at once

```javascript
const items = products.map((product) => createCard(product.name));
cards.append(...items); // one insertion instead of a thousand
```

Read more: [The DOM on MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model).

## Code examples

The demo is in `index.html`, `style.css` and `script.js`. All snippets from the article as separate files:

- [01-intro.html](examples/01-intro.html)
- [02-find.js](examples/02-find.js)
- [03-change.js](examples/03-change.js)
- [04-create-and-insert.js](examples/04-create-and-insert.js)
- [05-bring-the-list-to-life.js](examples/05-bring-the-list-to-life.js)
- [06-innerhtml-convenient-but-dangerous.js](examples/06-innerhtml-convenient-but-dangerous.js)
- [07-a-template-for-long-markup.html](examples/07-a-template-for-long-markup.html)
- [08-a-template-for-long-markup.js](examples/08-a-template-for-long-markup.js)
- [09-many-elements-at-once.js](examples/09-many-elements-at-once.js)

---

Author: [Sasha Zimin](https://zimin.dev) · Blog: [blog.zimin.dev](https://blog.zimin.dev)
