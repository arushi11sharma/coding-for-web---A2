// src/components/Filters.jsx
import React from "react";

export default function Filters({
  selectedOccasion, setSelectedOccasion,
  colors, selectedColors, toggleColor,
  types, selectedTypes, toggleType,
  minPrice, setMinPrice, maxPrice, setMaxPrice,
  minRating, setMinRating,
  clearAll
}) {
  return (
    <div className="card p-3">
      <h6 className="mb-3">Filters</h6>

      <label className="form-label small">Occasion</label>
      <select className="form-select mb-3" value={selectedOccasion} onChange={e => setSelectedOccasion(e.target.value)}>
        <option value="">All</option>
        {['Birthday','Anniversary','Wedding','Sympathy','Congratulations','Thank You'].map(o => <option key={o} value={o}>{o}</option>)}
      </select>

      <label className="form-label small">Color</label>
      <div className="mb-3">
        {colors.map(c => (
          <button key={c} type="button" className={`btn btn-sm me-2 mb-2 filter-pill ${selectedColors.includes(c) ? 'active' : ''}`} onClick={() => toggleColor(c)}>{c}</button>
        ))}
      </div>

      <label className="form-label small">Type</label>
      <div className="mb-3">
        {types.map(t => (
          <button key={t} type="button" className={`btn btn-sm me-2 mb-2 filter-pill ${selectedTypes.includes(t) ? 'active' : ''}`} onClick={() => toggleType(t)}>{t}</button>
        ))}
      </div>

      <label className="form-label small">Price (₹)</label>
      <div className="d-flex gap-2 mb-3">
        <input className="form-control form-control-sm" placeholder="Min" value={minPrice} onChange={e=>setMinPrice(e.target.value)} />
        <input className="form-control form-control-sm" placeholder="Max" value={maxPrice} onChange={e=>setMaxPrice(e.target.value)} />
      </div>

      <label className="form-label small">Min rating</label>
      <select className="form-select mb-3 form-select-sm" value={minRating} onChange={e=>setMinRating(e.target.value)}>
        <option value="">Any</option>
        <option value="4">4+ stars</option>
        <option value="4.5">4.5+ stars</option>
      </select>

      <div className="d-flex gap-2">
        <button className="btn btn-outline-secondary btn-sm" onClick={clearAll}>Clear</button>
        <button className="btn btn-pastel btn-sm" onClick={() => { /* Apply is automatic in parent */ }}>Apply</button>
      </div>
    </div>
  );
}
