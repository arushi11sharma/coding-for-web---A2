// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";
import ProductCard from "../components/ProductCard";
import { PRODUCTS } from "../data/products";

export default function Home() {
  const best = PRODUCTS.slice(0, 6);

  return (
    <main>
      <HeroCarousel />

      <section className="container my-5">
        <div className="d-flex justify-content-between align-items-end mb-3">
          <h2 className="h-display m-0">Best Sellers</h2>
          <Link to="/products" className="btn btn-link">View all →</Link>
        </div>
        <div className="row g-4">
          {best.map(p => <ProductCard key={p.id} p={p} />)}
        </div>
      </section>

      <section className="container my-5">
        <h2 className="h-display mb-3">Our Services</h2>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card p-3">
              <h5>Bespoke Floral Arrangements</h5>
              <p className="text-muted">
                Customised bouquets and arrangements tailored for personal gifting, events, and special occasions.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">
              <h5>Event & Wedding Floral Design</h5>
              <p className="text-muted">
                 Elegant floral styling for weddings, corporate gatherings, and private celebrations.
              </p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">
              <h5>Floral Subscriptions & Deliveries</h5>
              <p className="text-muted">
                 Regular doorstep delivery of fresh, seasonal blooms to homes, offices, and boutiques.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
