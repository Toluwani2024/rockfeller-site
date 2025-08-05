import React from 'react'

const Footer = () => {
  return (
    <footer className="footer">
  <div className="footer-content">
    <div className="footer-section">
      <h3>Address</h3>
      <p>7 Odunbaku Street, Off Okunola Road, Egbeda, Lagos</p>
      <p>Phone: <a href="tel:+2348128817960">+234 812 881 7960</a></p>
      <p>Email: <a href="mailto:Olakunleabbey2@gmail.com">Olakunleabbey2@gmail.com</a></p>
    </div>

    <div className="footer-section">
      <h3>Opening Hours</h3>
      <p>Mon - Sat: 10:00am - 9:30pm</p>
      <p>Sunday: 10:00am - 9:30pm</p>
    </div>

    <div className="footer-section">
      <h3>Quick Links</h3>
      <a href="#about">About</a><br />
      <a href="#gallery">Gallery</a><br />
      <a href="#contact">Contact</a>
    </div>
  </div>

  <div className="map-container">
    <iframe
      title="Rockfeller Map"
      src="https://www.google.com/maps?q=7+Odunbaku+Street,+Egbeda,+Lagos&output=embed"
      width="100%"
      height="250"
      style={{ border: 0 }}
      allowFullScreen=""
      loading="lazy"
    ></iframe>
  </div>

  <p className="copyright">© 2025 Rockfeller Saloon. All rights reserved.</p>
</footer>




  )
}

export default Footer

