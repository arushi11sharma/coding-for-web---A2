// src/components/ProductCard.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ p }) {
  const { addToCart } = useCart();
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className="card product-card h-100">
        <img src={p.images[0]} className="card-img-top" style={{height:220}} alt={p.name}/>
        <div className="card-body d-flex flex-column">
          <div className="d-flex justify-content-between align-items-start">
            <h5 className="card-title h-display" style={{fontSize:'1.05rem'}}>{p.name}</h5>
            <span className="badge badge-soft">★ {p.rating}</span>
          </div>
          <p className="text-muted small mb-2">{p.colors.join(', ')} • {p.type}</p>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <strong className="fs-6">₹{p.price}</strong>
            <div>
              <button className="btn btn-sm btn-outline-dark me-2" onClick={() => addToCart(p, 1)}>Add</button>
              <Link to={`/product/${p.slug}`} className="btn btn-sm btn-pastel">Details</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
