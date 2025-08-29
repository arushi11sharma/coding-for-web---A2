// src/components/Navbar.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { OCCASIONS } from "../data/products";

export default function Navbar() {
  const { items } = useCart();
  const count = items.reduce((s, i) => s + i.qty, 0);

  return (
    <header className="site-header sticky-top bg-white border-bottom">
      <nav className="navbar navbar-expand-lg container">
        <Link className="navbar-brand h-display" to="/">Fleurish</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link" to="/">Home</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/products">Shop</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/profile">Profile</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/contact">Contact Us</Link></li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <Link to="/cart" className="btn btn-outline-dark position-relative">
              <i className="bi bi-bag"></i>
              {count > 0 && <span className="badge bg-danger rounded-pill position-absolute top-0 start-100 translate-middle">{count}</span>}
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
}
