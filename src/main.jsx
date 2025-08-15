import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// Global styles
import "./assets/styles/variables.css"; // Theme variables
import "./App.css"; // Main layout styles

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
