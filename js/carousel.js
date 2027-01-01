import {collection} from '../js/collection.js'
import { books } from "../js/books.js";
let carouselHTML = '';

collection.forEach((collectionItem)=>{
    const bookId = collectionItem.bookId;

    let matchingBook;

    books.forEach((book)=>{
        if (book.id === bookId){
            matchingBook = book;

        }
    });

    carouselHTML += `
    
     <div class="slide" style="background: url('${matchingBook.image}') center / cover no-repeat;">
      <div class="carousel-image"> 
      <img src="${matchingBook.image}" alt="" />
     </div>
     <div class="about-book">
     <div class="book-name-slide">${matchingBook.name}
    </div>
     <div class="sypnosis">
     Felix was one of the best elite special ops soldier in the world and now he is reincarnated as a bookkeeper with a trash ability in a Esper filled world which thrives on the rule of the strong prey on the weak, when he is give a nameless book by a mysterious stranger, he gains a system and finds out that his supposed trash ability is actually a powerful ability above the SSS rank so now he is determined to find out the truth about the parents he never knew and on the way he meets powerful people and the mysterious stranger who introduces him to a whole new world of adventure and danger.
     </div>
     </div>
     </div>
    `
    

});

document.querySelector('.js-carousel').innerHTML = carouselHTML;