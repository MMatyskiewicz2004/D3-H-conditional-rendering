import React from "react";

const BookCard = ({ image, title, authors, url }) => {
  return (
    <div className="book-card">
      <img src={image} alt={title} className="book-image" />
      <h3>{title}</h3>
      <p>{authors}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        View Details
      </a>
    </div>
  );
};

export default BookCard;
/