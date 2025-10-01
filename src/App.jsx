import React, { useMemo, useState } from "react";
import BookCard from "./components/BookCard";
import books from "../data/books.json";
import "./App.css";

function App() {
  const [bookList, setBookList] = useState(() =>
    (books || []).map((b, idx) => ({ id: b.isbn13 || String(idx), ...b }))
  );
  const [selectedIds, setSelectedIds] = useState(new Set());
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleRemove = (id) => {
    setBookList((prev) => prev.filter((b) => b.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>My Book Catalog</h1>
      </header>

      {/* Content Area */}
      <main className="content grid">
        {/* Add Button column */}
        <div className="add-btn" onClick={openModal}>New</div>

        {/* Books from JSON in their own grid so none go under the Add card */}
        <div className="cards-grid">
          {bookList.map((book, index) => (
            <BookCard
              key={book.id}
              id={book.id}
              image={book.image}
              title={book.title}
              price={book.price}
              url={book.url}
              selected={selectedIds.has(book.id)}
              onToggleSelect={handleToggleSelect}
              onRemove={handleRemove}
            />
          ))}
        </div>
      </main>

      {isModalOpen && (
        <div className="modal-overlay" onClick={(e) => { if (e.target.classList.contains("modal-overlay")) closeModal(); }}>
          <div className="modal">
            <h2>Add Book</h2>
            <form onSubmit={(e) => { e.preventDefault(); closeModal(); }}>
              <label>
                <span>Title</span>
                <input type="text" placeholder="book title..." required />
              </label>
              <label>
                <span>Author</span>
                <input type="text" placeholder="Author" />
              </label>
              <label>
                <span>Publisher</span>
                <input type="text" placeholder="Publisher" />
              </label>
              <label>
                <span>Publication Year</span>
                <input type="number" placeholder="" />
              </label>
              <label>
                <span>Language</span>
                <input type="text" placeholder="Language" />
              </label>
              <label>
                <span>Pages</span>
                <input type="number" placeholder="" />
              </label>
              <div className="modal-actions">
                <button type="submit" className="primary">SAVE</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 My Book Catalog</p>
      </footer>
    </div>
  );
}

export default App;