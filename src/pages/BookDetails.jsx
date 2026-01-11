import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getBook } from "../api/books";

export default function BookDetails() {
  const { isbn } = useParams();
  const [book, setBook] = useState(null);

  useEffect(() => {
    getBook(isbn).then(({ data }) => setBook(data));
  }, [isbn]);

  if (!book) return <div>Загрузка...</div>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{book.title}</h1>
      <p>Автор: {book.author}</p>
      <p>Жанр: {book.genre}</p>
      <p>Год: {book.year}</p>
      <p>Страницы: {book.pages}</p>
      <p>Доступна: {book.availability ? "✅ Да" : "❌ Нет"}</p>
    </div>
  );
}
