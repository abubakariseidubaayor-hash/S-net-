export const collection = [ ];

export function addToCollection(bookId) {
  let matchingItem;

  collection.forEach((collectionItem) => {
    if (bookId === collectionItem.bookId) {
      matchingItem = collectionItem;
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
}
