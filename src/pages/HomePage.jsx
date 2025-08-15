import React from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import MapView from "../components/MapView";
import Footer from "../components/Footer";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-100">
      {/* Navbar */}
      <Navbar />

      {/* Main Content */}
      <main className="flex-grow flex flex-col items-center">
        {/* Search Area */}
        <motion.div
          className="w-full max-w-4xl px-4 py-4"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <SearchBar />
        </motion.div>

        {/* Map View */}
        <motion.div
          className="w-full max-w-6xl flex-grow px-4 pb-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <div className="rounded-lg overflow-hidden shadow-lg h-[70vh] bg-white">
            <MapView />
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
