const items = products.map((product) => createCard(product.name));
cards.append(...items); // one insertion instead of a thousand
