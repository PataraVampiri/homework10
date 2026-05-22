import { useState, useContext } from "react";
import { BlogContext } from "../store/BlogContext";
import { useNavigate } from "react-router-dom";

export default function CreateBlog() {
  const { addBlog } = useContext(BlogContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    addBlog(title, description);

    navigate("/");
  };

  return (
    <form onSubmit={handleSubmit} className="create-blog-form">
      <h1>Create Blog </h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit"> Add Blog</button>
    </form>
  );
}