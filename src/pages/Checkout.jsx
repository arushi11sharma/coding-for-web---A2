import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const { items, total, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  // State for form data and errors
  const [formData, setFormData] = useState({
    postalCode: "",
    creditCard: "",
    phone: "",
    deliveryDate: "",
    cardExpiry: "",
    cvv: ""
  });
  const [errors, setErrors] = useState({});

  function onSubmit(e) {
    e.preventDefault();

    // check if any errors remain
    if (Object.values(errors).some(err => err)) {
      alert("Please fix the errors before submitting.");
      return;
    }

    setPlaced(true);
    setTimeout(() => clearCart(), 200);
  }

  // Handle number-only fields
  function handleNumberChange(e) {
    const { name, value } = e.target;

    if (/^\d*$/.test(value)) {
      setFormData({ ...formData, [name]: value });
      setErrors({ ...errors, [name]: "" });
    } else {
      setErrors({ ...errors, [name]: "Only numbers allowed" });
    }
  }

  if (placed) {
    return (
      <section className="container my-5">
        <div className="alert alert-success rounded-4">
          <h4 className="alert-heading">Order placed!</h4>
          <p>Your order is confirmed (simulation). A receipt will be emailed.</p>
          <hr />
          <div className="d-flex gap-2">
            <Link to="/" className="btn btn-pastel">Back to Home</Link>
            <Link to="/products" className="btn btn-outline-dark">Continue Shopping</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="container my-5">
      <div className="row g-4">
        <div className="col-lg-7">
          <form className="card p-3" onSubmit={onSubmit}>
            <h5>Customer Details</h5>
            <div className="row g-2">
              <div className="col-md-6">
                <label className="form-label">Full name</label>
                <input className="form-control" required />
              </div>
              <div className="col-md-6">
                <label className="form-label">Email</label>
                <input type="email" className="form-control" required />
              </div>
              <div className="col-12">
                <label className="form-label">Address</label>
                <input className="form-control" required />
              </div>
              <div className="col-md-4">
                <label className="form-label">City</label>
                <input className="form-control" required />
              </div>
              <div className="col-md-4">
                <label className="form-label">Postal code</label>
                <input
                  name="postalCode"
                  className="form-control"
                  value={formData.postalCode}
                  onChange={handleNumberChange}
                  required
                />
                {errors.postalCode && <small className="text-danger">{errors.postalCode}</small>}
              </div>
              <div className="col-md-4">
                <label className="form-label">Phone number</label>
                <input
                  name="phone"
                  className="form-control"
                  value={formData.phone}
                  onChange={handleNumberChange}
                  required
                />
                {errors.phone && <small className="text-danger">{errors.phone}</small>}
              </div>
              <div className="col-md-4">
                <label className="form-label">Delivery date</label>
                <input
                  name="deliveryDate"
                  className="form-control"
                  value={formData.deliveryDate}
                  onChange={handleNumberChange}
                  required
                />
                {errors.deliveryDate && <small className="text-danger">{errors.deliveryDate}</small>}
              </div>
            </div>

            <hr className="my-3" />

            <h5>Payment</h5>
            <div className="row g-2">
              <div className="col-md-8">
                <label className="form-label">Card number</label>
                <input
                  name="creditCard"
                  className="form-control"
                  placeholder="1111 2222 3333 4444"
                  value={formData.creditCard}
                  onChange={handleNumberChange}
                  required
                />
                {errors.creditCard && <small className="text-danger">{errors.creditCard}</small>}
              </div>
              <div className="col-md-2">
                <label className="form-label">MM/YY</label>
                <input
                  name="cardExpiry"
                  className="form-control"
                  value={formData.cardExpiry}
                  onChange={handleNumberChange}
                  required
                />
                {errors.cardExpiry && <small className="text-danger">{errors.cardExpiry}</small>}
              </div>
              <div className="col-md-2">
                <label className="form-label">CVV</label>
                <input
                  name="cvv"
                  className="form-control"
                  value={formData.cvv}
                  onChange={handleNumberChange}
                  required
                />
                {errors.cvv && <small className="text-danger">{errors.cvv}</small>}
              </div>
            </div>

            <button className="btn btn-pastel w-100 mt-3">Place Order</button>
          </form>
        </div>

        <div className="col-lg-5">
          <div className="card p-3">
            <h5>Your Items</h5>
            <ul className="list-group list-group-flush mb-3">
              {items.map(i => (
                <li className="list-group-item d-flex justify-content-between" key={i.id}>
                  <span>{i.name} × {i.qty}</span>
                  <strong>₹{(i.price * i.qty).toFixed(2)}</strong>
                </li>
              ))}
            </ul>
            <div className="d-flex justify-content-between">
              <span>Total</span>
              <strong>₹{total.toFixed(2)}</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
