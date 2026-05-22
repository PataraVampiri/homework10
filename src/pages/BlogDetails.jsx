import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { BlogContext } from "../store/BlogContext";

export default function BlogDetails() {
  const { id } = useParams();
  const { blogs } = useContext(BlogContext);

  const blog = blogs.find((b) => b.id === Number(id));

  if (!blog) {
    return <h2>Blog not found</h2>;
  }

  return (
    <main className="blog-detail">
      <h1>{blog.title}</h1>
      <p>{blog.content}</p>
      <p>{blog.description}</p>
    </main>
  );
}