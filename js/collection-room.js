import { collection } from "../js/collection.js";
import { books } from "../js/books.js";

let collectionSummaryHTML= '';
collection.forEach((collectionItem) => {
  const bookId = collectionItem.bookId;
 
  let matchingBook;

  books.forEach((book) => {
    if (book.id === bookId) {
      matchingBook = book;
    }
  });

 collectionSummaryHTML += ` <div class="collection-item-container">
        <img src="${matchingBook.image}" alt="" />
        <h2>Mickey 17 ${matchingBook.name}</h2>
        <p>S-Coins: ${(matchingBook.sCoins / 100).toFixed(2)}</p>
        <button>Read Now</button>
        <button>Remove</button>
      </div> 
      `;
});


document.querySelector('.js-collection-summary').innerHTML = collectionSummaryHTML;

