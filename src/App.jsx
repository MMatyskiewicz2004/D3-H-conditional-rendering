import React, { useMemo, useState } from "react";
import BookCard from "./components/BookCard";
import "./App.css";

function App() {
  const [bookList, setBookList] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    publicationYear: '',
    language: '',
    pages: '',
    url: ''
  });

  const handleToggleSelect = (id) => {
    setBookList((prev) => 
      prev.map(book => ({
        ...book,
        selected: book.id === id ? !book.selected : false
      }))
    );
    setSelectedId(prev => prev === id ? null : id);
  };

  const handleDelete = () => {
    if (selectedId) {
      setBookList((prev) => prev.filter((b) => b.id !== selectedId));
      setSelectedId(null);
    }
  };

  const handleUpdate = () => {
    // No-op for now as requested
    console.log('Update functionality not implemented yet');
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    if (formData.title && formData.author) {
      const newBook = {
        id: Date.now().toString(),
        title: formData.title,
        author: formData.author,
        publisher: formData.publisher,
        publicationYear: formData.publicationYear,
        language: formData.language,
        pages: formData.pages,
        url: formData.url || '#',
        image: formData.url || 'https://via.placeholder.com/200x300?text=No+Image',
        price: '',
        selected: false
      };
      setBookList(prev => [...prev, newBook]);
      setFormData({ 
        title: '', 
        author: '', 
        publisher: '',
        publicationYear: '',
        language: '',
        pages: '',
        url: '' 
      });
      closeModal();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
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
        {/* Left Column with controls */}
        <div className="left-column">
          <div className="add-btn" onClick={openModal}>New</div>
          <div className="action-buttons">
            <button className="edit-btn" onClick={handleUpdate}>Edit</button>
            <button className="delete-btn" onClick={handleDelete}>Delete</button>
          </div>
        </div>

        {/* Right Column with books */}
        <div className="cards-grid">
          {bookList.map((book, index) => (
            <BookCard
              key={book.id}
              id={book.id}
              image={book.image}
              title={book.title}
              price={book.price}
              url={book.url}
              selected={book.selected}
              onToggleSelect={handleToggleSelect}
            />
          ))}
        </div>
      </main>

      {isModalOpen && (
        <div className="modal-overlay" onClick={(e) => { if (e.target.classList.contains("modal-overlay")) closeModal(); }}>
          <div className="modal">
            <h2>Add Book</h2>
            <form onSubmit={handleAddBook}>
              <label>
                <span>Title</span>
                <input 
                  type="text" 
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  placeholder="book title..." 
                  required 
                />
              </label>
              <label>
                <span>Author</span>
                <input 
                  type="text" 
                  name="author"
                  value={formData.author}
                  onChange={handleInputChange}
                  placeholder="Author" 
                  required 
                />
              </label>
              <label>
                <span>Publisher</span>
                <input 
                  type="text" 
                  name="publisher"
                  value={formData.publisher}
                  onChange={handleInputChange}
                  placeholder="Publisher" 
                />
              </label>
              <label>
                <span>Publication Year</span>
                <input 
                  type="number" 
                  name="publicationYear"
                  value={formData.publicationYear}
                  onChange={handleInputChange}
                  placeholder="2024" 
                />
              </label>
              <label>
                <span>Language</span>
                <input 
                  type="text" 
                  name="language"
                  value={formData.language}
                  onChange={handleInputChange}
                  placeholder="Language" 
                />
              </label>
              <label>
                <span>Pages</span>
                <input 
                  type="number" 
                  name="pages"
                  value={formData.pages}
                  onChange={handleInputChange}
                  placeholder="300" 
                />
              </label>
              <label>
                <span>Book Cover URL</span>
                <input 
                  type="text" 
                  name="url"
                  value={formData.url}
                  onChange={handleInputChange}
                  placeholder="https://example.com/book-cover.jpg" 
                />
              </label>
              <div className="modal-actions">
                <button type="submit" className="primary">SAVE</button>
                <button type="button" onClick={closeModal}>CANCEL</button>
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