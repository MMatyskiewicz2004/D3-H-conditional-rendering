import React from "react";

const BookCard = ({ id, image, title, price, url, selected, onToggleSelect }) => {
  const handleCardClick = (e) => {
    // Avoid toggling when clicking on actionable children like links
    const tag = e.target.tagName.toLowerCase();
    if (tag === "a") return;
    onToggleSelect?.(id);
  };

  return (
    <div className={`book-card${selected ? " selected" : ""}`} onClick={handleCardClick}>
      <img src={image} alt={title} className="book-image" />
      {price && <p className="book-price">{price}</p>}
      <a href={url} target="_blank" rel="noopener noreferrer">
        Learn more
      </a>
    </div>
  );
};

export default BookCard;
