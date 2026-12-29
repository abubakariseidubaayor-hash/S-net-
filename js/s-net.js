import { collection } from '../js/collection.js';
import { books } from '../js/books.js';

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
        quantity: 1,
      });
    }

    let collectionQuantity = 0;

    collection.forEach((item) => {
      collectionQuantity += item.quantity;
    });

    document.querySelector(".js-collection-quantity").innerHTML =
      collectionQuantity > 99 ? "99+" : collectionQuantity;
  });
});
