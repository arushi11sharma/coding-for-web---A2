// src/components/Footer.jsx
import React from "react";

export default function Footer(){
  return (
    <footer className="border-top mt-5">
      <div className="container py-4 d-flex flex-column flex-md-row justify-content-between align-items-center gap-2">
        <span className="text-muted">© {new Date().getFullYear()} Fleurish</span>
      </div>
    </footer>
  );
}
