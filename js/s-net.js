const books = [
  {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "/book images/Ability Steal System-image.png",
    name: "Ability Steal System",
    author: "Ice Master",
    genre: "Horror",
    rating: {
      stars: 4.5,
      count: 87,
    },
    sCoins: 1090,
  },
  {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    image: "/book images/NA.jpg",
    name: "The Nightmare Apocalypse",
    author: "Ice Master",
    genre: "Horror",
    rating: {
      stars: 4.5,
      count: 45,
    },
    sCoins: 2095,
  },
  {
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "/book images/TSE.png",
    name: "The Strongest Esper",
    author: "Ice Master",
    genre: "Horror",
    rating: {
      stars: 4,
      count: 56,
    },
    sCoins: 1020,
  },
];

let booksHTML = "";
books.forEach((book) => {
  booksHTML += `
        <div class="book-card">
          <div class="book-image-container"><img
            class="book-image"
            src="${book.image}"
          /></div>

          <div class="book-name" title="${book.name}">${book.name}</div>
         
         
          <div class="book-rating-container">
            <img class="product-rating-stars" src="/book images/ratings/rating-${book.rating.stars * 10}.png">
            <div class="product-rating-count">${book.rating.count} </div>
          </div>

          <div class="s-coins">S-Coins: ${(book.sCoins / 100).toFixed(2)} </div>
         
          <div class="add-buttons">
            <button class="read-now-button"> Read Now</button>
            <button class="add-to-collection-button js-add-to-collection-button" 
            data-book-id="${book.id}"> Add to collection</button>
          </div>
        </div>
    `;
});

document.querySelector(".js-books-grid").innerHTML = booksHTML;

document.querySelectorAll(".js-add-to-collection-button").forEach((button) => {
  button.addEventListener("click", () => {
    const bookId = button.dataset.bookId;

    let matchingItem;

    collection.forEach((item) => {
      if (bookId === item.bookId) {
        matchingItem = item;
      }
    });
    if (matchingItem) {
      matchingItem.quantity += 1;
    } else {
      collection.push({
        bookId: bookId,
        quantity: 1 
      });
    }

    let collectionQuantity = 0;

    collection.forEach((item) => {
      collectionQuantity += item.quantity;
    });

    document.querySelector('.js-collection-quantity')
    .innerHTML = collectionQuantity> 99 ? '99+' : collectionQuantity;

    console.log(collectionQuantity);
    console.log(collection);
  });
});
