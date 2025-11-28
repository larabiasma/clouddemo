// api/getBook.js
export default function handler(req, res) {
  // On retourne un livre fictif
  const book = {
    title: "Harry Potter",
    author: "J.K. Rowling"
  };

  res.status(200).json({ message: "Book retrieved successfully!", book });
}
