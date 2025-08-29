import { useState } from "react";

function Contact() {
  const [message, setMessage] = useState({
    name: "",
    email: "",
    query: ""
  });

  const handleChange = (e) => {
    setMessage({ ...message, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thanks ${message.name}, we’ll get back to you soon! (Demo only)`);
  };

  return (
    <div className="container mt-5" style={{ maxWidth: "600px" }}>
      <h2 className="text-center mb-4">Get in Touch With Us</h2>
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label">Your Name</label>
          <input type="text" className="form-control" name="name" value={message.name} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Your Email</label>
          <input type="email" className="form-control" name="email" value={message.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Message</label>
          <textarea className="form-control" rows="4" name="query" value={message.query} onChange={handleChange} required></textarea>
        </div>
        <button type="submit" className="btn-pastel">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
