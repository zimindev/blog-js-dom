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
