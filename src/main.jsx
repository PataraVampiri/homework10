import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { BlogProvider } from "./store/BlogContext.jsx";
import './index.css'



ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <BlogProvider>
      <App />
    </BlogProvider>
  </BrowserRouter>
);