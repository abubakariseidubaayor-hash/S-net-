import { collection, addToCollection } from "../js/collection.js";
import { books } from "../js/books.js";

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
         
          <!--<div class="add-buttons">
            <button class="read-now-button"> Read Now</button>
            <button class="add-to-collection-button js-add-to-collection-button" 
            data-book-id="${book.id}"> Add to collection</button>
          </div>-->
        </div>
    `;
});

document.querySelector(".js-books-grid").innerHTML = booksHTML;

function updateCollectionQuantity() {
  let collectionQuantity = 0;

  collection.forEach((collectionItem) => {
    collectionQuantity += collectionItem.quantity;
  });

  document.querySelector(".js-collection-quantity").innerHTML =
    collectionQuantity > 99 ? "99+" : collectionQuantity;
}
document.querySelectorAll(".js-add-to-collection-button").forEach((button) => {
  button.addEventListener("click", () => {
    const bookId = button.dataset.bookId;
    addToCollection(bookId);
    updateCollectionQuantity();
  });
});
