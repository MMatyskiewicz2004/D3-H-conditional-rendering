import React from "react";

const BookCard = ({ image, title, price, url }) => {
  return (
    <div className="book-card">
      <img src={image} alt={title} className="book-image" />
      <p className="book-price">{price}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        View Details
      </a>
    </div>
  );
};

export default BookCard;
