import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { BlogContext } from "../store/BlogContext";

export default function HomePage() {
  const navigate = useNavigate();
  const { blogs } = useContext(BlogContext);

  return (
    <main className="blogs-container">
      <h1>Blogs </h1>
      {blogs.map((blog) => (
        <div key={blog.id} className="blog-card">
          <h3>{blog.title}</h3>
          <p>{blog.content}</p>
          <button onClick={() => navigate(`/blog/${blog.id}`)}>
            🌸 Read More
          </button>
        </div>
      ))}
    </main>
  );
}