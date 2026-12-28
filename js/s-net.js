const books = [
  {
    image: "/book images/Ability Steal System-image.png",
    name: "Ability Steal System ",
    author: "Ice Master",
    genre: "Horror",
    rating: {
      stars: 4.5,
      count: 87,
    },
    sCoins: 1090,
  },
  {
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
    image: "/book images/TSE.png",
    name: "The Strongest Esper",
    author: "Ice Master",
    genre: "Horror",
    rating: {
      stars: 4.5,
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

          <div class="book-name">${book.name}</div>
          <div class="author">${book.author}</div>
          <div class="genre">${book.genre}</div>
          <div class="book-rating-container">
            <img class="product-rating-stars" src="/book images/ratings/rationg-${book.rating.stars * 10}.png">
            <div class="product-rating-count">${book.count}</div>
          </div>

          <div class="s-coins"> ${(book.sCoins / 100).toFixed(2)}</div>
          <div class="added-to-collection"> 
            <img src="/book images/"> Added
          </div>
          
          <div>
            <button class="add-to-collection-button"> Add to collection</button>
          </div>
        </div>
    `;
});

document.querySelector(".js-books-grid").innerHTML = booksHTML;
