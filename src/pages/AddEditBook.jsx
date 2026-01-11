import { useParams, useNavigate } from "react-router-dom";
import { addBook, getBook, updateBook } from "../api/books";
import { useEffect, useState } from "react";
import BookForm from "../components/BookForm";

export default function AddEditBook() {
  const { isbn } = useParams();
  const navigate = useNavigate();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isbn) {
      getBook(isbn)
        .then(({ data }) => setBook(data))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, [isbn]);

  const handleSubmit = async (data) => {
    try {
      isbn ? await updateBook(isbn, data) : await addBook(data);
      navigate("/");
    } catch (err) {
      alert("Ошибка при сохранении книги");
    }
  };

  if (loading) return <div className="p-6">Загрузка...</div>;

  return (
    <div className="p-6">
      <h1 className="text-xl mb-4">{isbn ? "Редактирование книги" : "Добавление книги"}</h1>
      <BookForm initialData={book || {}} onSubmit={handleSubmit} />
    </div>
  );
}
