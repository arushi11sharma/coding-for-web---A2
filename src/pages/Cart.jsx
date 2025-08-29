// src/pages/Cart.jsx
import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Cart(){
  const { items, updateQty, removeFromCart, subtotal, tax, shipping, total } = useCart();

  if (!items.length) return (
    <section className="container my-5 text-center">
      <h3>Your cart is empty</h3>
      <p className="text-muted">Add some flowers to your cart.</p>
      <Link to="/products" className="btn btn-pastel">Shop flowers</Link>
    </section>
  );

  return (
    <section className="container my-4">
      <div className="row">
        <div className="col-lg-8">
          <div className="list-group">
            {items.map(i => (
              <div className="list-group-item d-flex gap-3 align-items-center" key={i.id}>
                <img src={i.image} alt={i.name} style={{width:96, height:96, objectFit:'cover', borderRadius:8}}/>
                <div className="flex-grow-1">
                  <div className="d-flex justify-content-between">
                    <strong>{i.name}</strong>
                    <span>₹{i.price}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2 mt-2">
                    <input type="number" min="1" value={i.qty} onChange={e => updateQty(i.id, Number(e.target.value || 1))} className="form-control quantity-input" />
                    <button className="btn btn-outline-danger btn-sm" onClick={() => removeFromCart(i.id)}>Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card p-3">
            <h5>Order Summary</h5>
            <div className="d-flex justify-content-between"><span>Subtotal</span><strong>₹{subtotal.toFixed(2)}</strong></div>
            <div className="d-flex justify-content-between text-muted"><span>Tax (7%)</span><span>₹{tax.toFixed(2)}</span></div>
            <div className="d-flex justify-content-between text-muted"><span>Shipping</span><span>₹{shipping.toFixed(2)}</span></div>
            <hr />
            <div className="d-flex justify-content-between"><span>Total</span><strong>₹{total.toFixed(2)}</strong></div>
            <Link to="/checkout" className="btn btn-pastel w-100 mt-3">Proceed to Checkout</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
