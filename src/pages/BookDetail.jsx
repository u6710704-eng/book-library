import { useParams } from "react-router-dom";

function BookDetail() {
  const { id } = useParams();
  return <p><strong>Book ID: {id}</strong></p>;
}

export default BookDetail;
