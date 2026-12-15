document.querySelector('.card');       // the first one by a CSS selector, or null
document.querySelectorAll('.card');    // all of them
document.getElementById('add');        // by id

const card = document.querySelector('.card');
card.querySelector('button');   // only inside the card
card.closest('ul');             // the nearest parent
card.children;                  // the child elements
card.nextElementSibling;        // the neighbour
