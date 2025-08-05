import React from 'react';
import './Contact.css';
import { FaWhatsapp, FaInstagram } from 'react-icons/fa';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <h2>Contact Us</h2>
      <p>Feel free to reach out or book an appointment:</p>
      <div className="contact-buttons">
        <a
          href="https://wa.me/2348128817960"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn"
        >
          <FaWhatsapp size={20} />
          WhatsApp
        </a>
        <a
          href="https://instagram.com/rockefeller_barbershop"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-btn instagram"
        >
          <FaInstagram size={20} />
          Instagram
        </a>
      </div>
    </section>
  );
};

export default Contact;
