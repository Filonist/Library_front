import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8000",
});

// Получение списка книг с фильтрацией
export const getBooks = (params) => api.get("/books", { params });

// Получение одной книги по ISBN
export const getBook = (isbn) => api.get(`/books/${isbn}`);

// Добавление книги
export const addBook = (data) => api.post("/books", data);

// Полное обновление книги
export const updateBook = (isbn, data) => api.put(`/books/${isbn}`, data);

// Частичное обновление книги
export const patchBook = (isbn, data) => api.patch(`/books/${isbn}`, data);

// Удаление книги
export const deleteBook = (isbn) => api.delete(`/books/${isbn}`);
