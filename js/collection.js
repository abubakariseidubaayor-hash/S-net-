export const collection = [
  { bookId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6", quantity: 2 },
  {
    bookId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 2,
  },
];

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
