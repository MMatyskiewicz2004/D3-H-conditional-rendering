import React from "react";

const BookCard = ({ id, image, title, price, url, selected, onToggleSelect, onRemove }) => {
  const handleCardClick = (e) => {
    // Avoid toggling when clicking on actionable children like the remove button or links
    const tag = e.target.tagName.toLowerCase();
    if (tag === "button" || tag === "a") return;
    onToggleSelect?.(id);
  };

  return (
    <div className={`book-card${selected ? " selected" : ""}`} onClick={handleCardClick}>
      <button className="remove-btn" onClick={() => onRemove?.(id)}>Remove</button>
      <img src={image} alt={title} className="book-image" />
      <p className="book-price">{price}</p>
      <a href={url} target="_blank" rel="noopener noreferrer">
        Learn more
      </a>
    </div>
  );
};

export default BookCard;
