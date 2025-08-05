import React from 'react';
import './About.css';
import barberImg from '../assets/img9.jpg';

const About = () => {
  return (
    <section id="about" className="about-section">
      <div className="about-watermark">ABOUT</div>

      <div className="about-content">
        <div className="about-image">
          <img src={barberImg} alt="Barber" />
        </div>

        <div className="about-text">
          <h2>About</h2>
          <p>
            Rockfeller Salon is more than just a barbershop — it's a lifestyle.
            With a passion for sharp cuts and smooth fades, our mission is to
            make every customer leave feeling fresh and confident.
          </p>
          <p>
            Our master barbers blend modern grooming with timeless tradition to
            give you the best of both worlds.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
