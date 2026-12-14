import { HashRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Books from "./pages/Books";
import BookDetail from "./pages/BookDetail";
import "./index.css";

function App() {
  return (
    <HashRouter>
      <header>
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/books" element={<Books />}>
            <Route path=":id" element={<BookDetail />} />
          </Route>
        </Routes>
      </main>
    </HashRouter>
  );
}

export default App;
