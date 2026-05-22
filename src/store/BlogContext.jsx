import { createContext, useState } from "react";

export const BlogContext = createContext(null);

export function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([
    {
      id: 1,
      title: "Blog 1",
      content: "Lorem ipsum dolor sit amet...",
      description: "This is the full description for blog 1",
    },
    {
      id: 2,
      title: "Blog 2",
      content: "Lorem ipsum dolor sit amet...",
      description: "This is the full description for blog 2",
    },
  ]);

  const addBlog = (title, description) => {
    const newBlog = {
      id: Date.now(),
      title,
      content: description.substring(0, 50) + "...",
      description,
    };

    setBlogs((prev) => [...prev, newBlog]);
  };

  return (
    <BlogContext.Provider value={{ blogs, addBlog }}>
      {children}
    </BlogContext.Provider>
  );
}