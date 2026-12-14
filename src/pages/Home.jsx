import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Welcome to the Book Library</h1>
      <p>
        Browse our collection in the <Link to="/books">catalog</Link>.
      </p>
    </div>
  );
}

export default Home;
