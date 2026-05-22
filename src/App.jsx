import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import BlogDetails from "./pages/BlogDetails";
import CreateBlog from "./pages/CreateBlog";
import Header from "./components/Header";
import "./App.css";

function App() {
  return (
    <div>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/blog/:id" element={<BlogDetails />} />
        <Route path="/CreateBlog" element={<CreateBlog />} />
      </Routes>
    </div>
  );
}

export default App;