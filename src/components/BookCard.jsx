import { Link } from "react-router-dom";

function BookCard({ title, author, genre, availability, url }) {
  return (
    <div className="book-card">
      <h3>{title}</h3>
      <p>Author: {author}</p>
      <p>Genre: {genre}</p>
      <p>Availability: {availability}</p>
      <Link to={url}>View book</Link>
    </div>
  );
}

export default BookCard;
