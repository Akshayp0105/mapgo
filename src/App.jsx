import React from "react";

// Components
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";



// Pages
import HomePage from "./pages/HomePage.jsx";

export default function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}
