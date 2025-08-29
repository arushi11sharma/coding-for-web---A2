// src/pages/Products.jsx
import React, { useEffect, useMemo, useState } from "react";
import { PRODUCTS } from "../data/products";
import ProductCard from "../components/ProductCard";
import Filters from "../components/Filters";
import { useLocation, Link } from "react-router-dom";

export default function Products() {
  const [selectedOccasion, setSelectedOccasion] = useState('');
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedTypes, setSelectedTypes] = useState([]);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [minRating, setMinRating] = useState('');
  const [sort, setSort] = useState('featured');
  const [visible, setVisible] = useState(9);

  const location = useLocation();
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const occ = params.get('occasion');
    if (occ) setSelectedOccasion(occ);
  }, [location.search]);

  const colors = useMemo(() => [...new Set(PRODUCTS.flatMap(p => p.colors))], []);
  const types = useMemo(() => [...new Set(PRODUCTS.map(p => p.type))], []);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(p => {
      if (selectedOccasion && !p.occasion.includes(selectedOccasion)) return false;
      if (selectedColors.length && !selectedColors.some(c => p.colors.includes(c))) return false;
      if (selectedTypes.length && !selectedTypes.includes(p.type)) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (minRating && p.rating < Number(minRating)) return false;
      return true;
    }).sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'rating') return b.rating - a.rating;
      return a.id - b.id; // featured
    });
  }, [selectedOccasion, selectedColors, selectedTypes, minPrice, maxPrice, minRating, sort]);

  function toggleColor(c) { 
    setSelectedColors(prev => prev.includes(c) ? prev.filter(x => x !== c) : [...prev, c]); 
  }
  function toggleType(t) { 
    setSelectedTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]); 
  }
  function clearAll() { 
    setSelectedOccasion(''); 
    setSelectedColors([]); 
    setSelectedTypes([]); 
    setMinPrice(''); 
    setMaxPrice(''); 
    setMinRating(''); 
    setSort('featured'); 
    setVisible(9); 
  }

  return (
    <section className="container my-4">
      <div className="row gy-3">
        {/* Sidebar filters */}
        <div className="col-lg-3">
          <div className="sticky-top" style={{ top: '1rem' }}>
            <Filters
              selectedOccasion={selectedOccasion} setSelectedOccasion={setSelectedOccasion}
              colors={colors} selectedColors={selectedColors} toggleColor={toggleColor}
              types={types} selectedTypes={selectedTypes} toggleType={toggleType}
              minPrice={minPrice} setMinPrice={setMinPrice}
              maxPrice={maxPrice} setMaxPrice={setMaxPrice}
              minRating={minRating} setMinRating={setMinRating}
              clearAll={clearAll}
            />
          </div>
        </div>

        {/* Products grid */}
        <div className="col-lg-9">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <div>
              <Link to="/" className="btn btn-link">← Back to Home</Link>
            </div>
            <div className="d-flex gap-2 align-items-center">
              <label className="small text-muted me-2">Sort</label>
              <select 
                className="form-select form-select-sm" 
                style={{ width: '200px' }} 
                value={sort} 
                onChange={e => setSort(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low → High</option>
                <option value="price-desc">Price: High → Low</option>
                <option value="rating">Top rated</option>
              </select>
            </div>
          </div>

          <h3 className="h-display mb-3">Shop Flowers</h3>

          <div className="row g-4">
            {filtered.slice(0, visible).map(p => <ProductCard key={p.id} p={p} />)}
          </div>

          {filtered.length === 0 && (
            <div className="alert alert-light mt-4">No items match your filters.</div>
          )}

          {visible < filtered.length && (
            <div className="text-center mt-4">
              <button 
                className="btn btn-outline-dark" 
                onClick={() => setVisible(v => v + 9)}
              >
                Load more
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
