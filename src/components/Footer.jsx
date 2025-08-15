import React from "react";

export default function Footer() {
  return (
    <footer className="bg-white text-center py-3 shadow-inner fixed bottom-0 left-0 right-0">
      <p className="text-sm text-gray-500">
        © {new Date().getFullYear()} MapGO. All Rights Reserved.
      </p>
    </footer>
  );
}
