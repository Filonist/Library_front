import { useEffect, useState } from "react";
import { getBooks, deleteBook } from "../api/books";
import { Link } from "react-router-dom";
import BookTable from "../components/BookTable";
import BookFilters from "../components/BookFilters";

export default function BooksPage() {
  const [books, setBooks] = useState([]);
  const [filters, setFilters] = useState({});

  const loadBooks = async () => {
    const { data } = await getBooks(filters);
    setBooks(data);
  };

  useEffect(() => {
    loadBooks();
  }, [filters]);

  const handleDelete = async (isbn) => {
    await deleteBook(isbn);
    loadBooks();
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">📚 Книги</h1>
        <Link to="/add" className="bg-blue-600 text-white px-4 py-2 rounded">Добавить</Link>
      </div>

      <BookFilters onChange={setFilters} />
      <BookTable books={books} onDelete={handleDelete} />
    </div>
  );
}
