import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./App.css";

// index.html-এর <div id="root"> খুঁজে তার ভেতরে App কম্পোনেন্ট render করছি
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
