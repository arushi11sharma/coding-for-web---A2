// src/pages/ProductDetails.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { PRODUCTS } from "../data/products";
import { useCart } from "../context/CartContext";
import { Carousel } from "react-bootstrap";

export default function ProductDetails(){
  const { slug } = useParams();
  const product = PRODUCTS.find(p => p.slug === slug);
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const nav = useNavigate();

  if (!product) return <div className="container my-5"><p>Product not found.</p></div>;

  return (
    <section className="container my-5">
      <div className="row g-4">
        <div className="col-md-6">
          <Carousel>
            {product.images.map((src, i) => (
              <Carousel.Item key={i}>
                <img src={src} alt={`${product.name}-${i}`} className="d-block w-100 rounded-3" style={{height:420, objectFit:'cover'}}/>
              </Carousel.Item>
            ))}
          </Carousel>
        </div>

        <div className="col-md-6">
          <h1 className="h-display">{product.name}</h1>
          <div className="mb-2 text-muted">{product.colors.join(', ')} • {product.type}</div>
          <div className="mb-3"><span className="badge badge-soft">★ {product.rating}</span></div>
          <h3 className="mt-2">₹{product.price}</h3>
          <p className="text-muted">{product.description}</p>
          <p><strong>Delivery:</strong> <span className="text-muted">{product.delivery}</span></p>

          <div className="d-flex align-items-center gap-3 mt-3">
            <input type="number" min="1" value={qty} onChange={e=>setQty(Math.max(1, Number(e.target.value||1)))} className="form-control quantity-input" />
            <button className="btn btn-pastel" onClick={() => { addToCart(product, qty); nav('/cart'); }}>Add to Cart</button>
            <Link to="/products" className="btn btn-outline-secondary">Back to shop</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
