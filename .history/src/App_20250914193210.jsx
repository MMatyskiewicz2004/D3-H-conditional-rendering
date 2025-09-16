import React from "react";
import BookCard from "./components/BookCard";
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <h1>My Book Catalog</h1>
      </header>

      {/* Content Area */}
      <main className="content">
        <BookCard
          image="https://itbook.store/img/books/9781617294136.png"
          title="Securing DevOps"
          authors="Julien Vehent"
          url="https://itbook.store/books/9781617294136"
        />

        <BookCard
          image="https://itbook.store/img/books/9781491914915.png"
          title="Learning JavaScript"
          authors="Ethan Brown"
          url="https://itbook.store/books/9781491914915"
        />

        {/* Add Button */}
        <div className="add-btn">+ Add Book</div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>© 2025 My Book Catalog</p>
      </footer>
    </div>
  );
}

export default App;