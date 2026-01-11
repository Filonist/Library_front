import { BrowserRouter, Routes, Route } from "react-router-dom";
import BooksPage from "../pages/BooksPage";
import AddEditBook from "../pages/AddEditBook";
import BookDetails from "../pages/BookDetails";

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BooksPage />} />
        <Route path="/add" element={<AddEditBook />} />
        <Route path="/edit/:isbn" element={<AddEditBook />} />
        <Route path="/books/:isbn" element={<BookDetails />} />
      </Routes>
    </BrowserRouter>
  );
}
