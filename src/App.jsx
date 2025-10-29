import React, { useMemo, useState, useEffect } from "react";
import BookCard from "./components/BookCard";
import booksData from "../data/books.json";
import "./App.css";

function App() {
  const [bookList, setBookList] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [filterPublisher, setFilterPublisher] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    publisher: '',
    publicationYear: '',
    language: '',
    pages: '',
    price: '',
    url: ''
  });

  // Load books from localStorage on component mount
  useEffect(() => {
    const savedBooks = localStorage.getItem('bookCatalog');
    if (savedBooks) {
      setBookList(JSON.parse(savedBooks));
    } else {
      // Load initial data from JSON file
      setBookList(booksData);
    }
  }, []);

  // Save books to localStorage whenever bookList changes
  useEffect(() => {
    if (bookList.length > 0) {
      localStorage.setItem('bookCatalog', JSON.stringify(bookList));
    }
  }, [bookList]);

  // Get unique publishers for filter dropdown
  const uniquePublishers = useMemo(() => {
    const publishers = [...new Set(bookList.map(book => book.publisher))];
    return publishers.sort();
  }, [bookList]);

  // Filter books based on publisher
  const filteredBooks = useMemo(() => {
    if (!filterPublisher) return bookList;
    return bookList.filter(book => book.publisher === filterPublisher);
  }, [bookList, filterPublisher]);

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

  const handleEdit = () => {
    if (selectedId) {
      const bookToEdit = bookList.find(book => book.id === selectedId);
      if (bookToEdit) {
        setFormData({
          title: bookToEdit.title || '',
          author: bookToEdit.author || '',
          publisher: bookToEdit.publisher || '',
          publicationYear: bookToEdit.publicationYear || '',
          language: bookToEdit.language || '',
          pages: bookToEdit.pages || '',
          price: bookToEdit.price || '',
          url: bookToEdit.url || ''
        });
        setIsEditMode(true);
        setIsModalOpen(true);
      }
    }
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    if (formData.title && formData.author) {
      const newBook = {
        id: isEditMode ? selectedId : Date.now().toString(),
        title: formData.title,
        author: formData.author,
        publisher: formData.publisher,
        publicationYear: parseInt(formData.publicationYear) || null,
        language: formData.language,
        pages: parseInt(formData.pages) || null,
        price: parseFloat(formData.price) || 0,
        image: formData.url || 'https://via.placeholder.com/200x300?text=No+Image',
        url: formData.url || '#',
        selected: false
      };

      if (isEditMode) {
        setBookList(prev => prev.map(book => 
          book.id === selectedId ? newBook : book
        ));
        setIsEditMode(false);
        setSelectedId(null);
      } else {
        setBookList(prev => [...prev, newBook]);
      }

      setFormData({ 
        title: '', 
        author: '',
        publisher: '',
        publicationYear: '',
        language: '',
        pages: '',
        price: '',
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

  const openModal = () => {
    setIsEditMode(false);
    setFormData({ 
      title: '', 
      author: '',
      publisher: '',
      publicationYear: '',
      language: '',
      pages: '',
      price: '',
      url: '' 
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditMode(false);
    setFormData({ 
      title: '', 
      author: '',
      publisher: '',
      publicationYear: '',
      language: '',
      pages: '',
      price: '',
      url: '' 
    });
  };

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
            <button className="edit-btn" onClick={handleEdit} disabled={!selectedId}>Edit</button>
            <button className="delete-btn" onClick={handleDelete} disabled={!selectedId}>Delete</button>
          </div>
          
          {/* Filter Section */}
          <div className="filter-section">
            <label htmlFor="publisher-filter">filter by publisher:</label>
            <select 
              id="publisher-filter"
              value={filterPublisher}
              onChange={(e) => setFilterPublisher(e.target.value)}
              className="filter-select"
            >
              <option value="">All</option>
              {uniquePublishers.map(publisher => (
                <option key={publisher} value={publisher}>{publisher}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Right Column with books */}
        <div className="cards-grid">
          {filteredBooks.map((book) => (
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
            <h2>{isEditMode ? 'Edit Book' : 'Add Book'}</h2>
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
                <span>Price ($)</span>
                <input 
                  type="number" 
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder="19.99" 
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
                <button type="submit" className="primary">{isEditMode ? 'UPDATE' : 'SAVE'}</button>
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