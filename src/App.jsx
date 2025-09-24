import React from "react";
import BookCard from "./components/BookCard";
import books from "../data/books.json";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>My Book Catalog</h1>
      </header>

      {/* Content Area */}
      <main className="content grid">
        {/* Add Button column */}
        <div className="add-btn">New</div>

        {/* Books from JSON in their own grid so none go under the Add card */}
        <div className="cards-grid">
          {books.map((book, index) => (
            <BookCard
              key={book.isbn13 || index}
              image={book.image}
              title={book.title}
              price={book.price}
              url={book.url}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 My Book Catalog</p>
      </footer>
    </div>
  );
}

export default App;