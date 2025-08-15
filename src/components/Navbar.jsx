import React from "react";
import { motion } from "framer-motion";
import logo from "../assets/images/logo.png";

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80 }}
      className="flex justify-between items-center px-8 py-4 bg-white shadow-md fixed top-0 left-0 right-0 z-50"
    >
      {/* Logo & Name */}
      <div className="flex items-center gap-3">
        <img src={logo} alt="MapGO Logo" className="w-10 h-10" />
        <span className="text-xl font-bold text-blue-600">MapGO</span>
      </div>

      {/* Links */}
      <div className="flex gap-6 text-gray-600 font-medium">
        <a href="#about" className="hover:text-blue-600 transition">About Us</a>
        <a href="#contact" className="hover:text-blue-600 transition">Contact</a>
      </div>
    </motion.nav>
  );
}
