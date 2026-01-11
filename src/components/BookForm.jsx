import React, { useState } from "react";

export default function BookForm({ initialData = {}, onSubmit }) {
  const [form, setForm] = useState({
    isbn: "",
    title: "",
    author: "",
    genre: "classic",
    year: 2020,
    pages: 100,
    availability: true,
    ...initialData,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(form);
      }}
    >
      <input
        className="border p-2 w-full"
        name="isbn"
        placeholder="ISBN"
        value={form.isbn}
        onChange={handleChange}
        disabled={!!initialData.isbn}
      />
      <input
        className="border p-2 w-full"
        name="title"
        placeholder="Название"
        value={form.title}
        onChange={handleChange}
      />
      <input
        className="border p-2 w-full"
        name="author"
        placeholder="Автор"
        value={form.author}
        onChange={handleChange}
      />
      <select
        className="border p-2 w-full"
        name="genre"
        value={form.genre}
        onChange={handleChange}
      >
        <option value="classic">classic</option>
        <option value="horror">horror</option>
        <option value="fairy tale">fairy tale</option>
        <option value="fantasy">fantasy</option>
        <option value="detective">detective</option>
      </select>
      <input
        type="number"
        className="border p-2 w-full"
        name="year"
        placeholder="Год"
        value={form.year}
        onChange={handleChange}
      />
      <input
        type="number"
        className="border p-2 w-full"
        name="pages"
        placeholder="Страницы"
        value={form.pages}
        onChange={handleChange}
      />
      <label className="flex items-center gap-2">
        <input
          type="checkbox"
          name="availability"
          checked={form.availability}
          onChange={handleChange}
        />
        Доступна
      </label>
      <button className="bg-green-600 text-white px-4 py-2 rounded">Сохранить</button>
    </form>
  );
}
