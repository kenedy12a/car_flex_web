import { useState } from 'react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    axios.post(`${API_URL}/contact`, formData)
      .then(() => {
        setStatus('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      })
      .catch(() => {
        setStatus('Failed to send message.');
      });
  };

  return (
    <div className="contact-container">
      <div className="contact-header">
        <h1>Contact Car Flex</h1>
        <p>Have questions about buying or renting a car? Reach out to us.</p>
      </div>

      <div className="contact-wrapper">
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><strong>Location:</strong> Kigali, Rwanda</p>
          <p><strong>Phone / WhatsApp:</strong> +250 780 120 441</p>
          <p><strong>Email:</strong> carflexrwanda@gmail.com</p>
          <p><strong>Working Hours:</strong> Mon - Sat, 8:00 AM - 6:00 PM</p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              required
            />
          </div>

          <div className="form-group">
            <label>Message:</label>
            <textarea
              name="message"
              rows="11"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us which car you are interested in..."
              required
            ></textarea>
          </div>

          <button type="submit" className="submit-btn">Send Message</button>

          {status && <p className="status-msg">{status}</p>}
        </form>
      </div>
    </div>
  );
}

export default Contact;
