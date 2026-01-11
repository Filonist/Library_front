import { Link } from "react-router-dom";

export default function BookTable({ books, onDelete }) {
  return (
    <table className="w-full border mt-4">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 border">ISBN</th>
          <th className="p-2 border">Название</th>
          <th className="p-2 border">Автор</th>
          <th className="p-2 border">Жанр</th>
          <th className="p-2 border">Год</th>
          <th className="p-2 border">Доступна</th>
          <th className="p-2 border">Действия</th>
        </tr>
      </thead>
      <tbody>
        {books.map((b) => (
          <tr key={b.isbn} className="border-t">
            <td className="p-2 border">{b.isbn}</td>
            <td className="p-2 border">{b.title}</td>
            <td className="p-2 border">{b.author}</td>
            <td className="p-2 border">{b.genre}</td>
            <td className="p-2 border">{b.year}</td>
            <td className="p-2 border">{b.availability ? "✅" : "❌"}</td>
            <td className="p-2 border space-x-2">
                <Link to={`/books/${b.isbn}`} className="text-blue-600">Подробнее</Link>
                <Link to={`/edit/${b.isbn}`} className="text-yellow-600">✏</Link>
              <button onClick={() => onDelete(b.isbn)} className="text-red-600">🗑</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
