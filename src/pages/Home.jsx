import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="hero">
      <h2>Welcome to Aurorascape Development</h2>
      <h1>
        We redefine <span>excellence</span> in digital solutions.
      </h1>
      <p>
        Exclusively tailored software architecture for high-net-worth individuals and private enterprises across the globe. We seamlessly merge uncompromising security, absolute discretion, and bleeding-edge technology to craft bespoke digital experiences.
      </p>
      <div>
        <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', fontWeight: 500 }}>For more details</p>
        <Link to="/contact" className="btn-primary">
          Contact Us
        </Link>
      </div>
    </div>
  );
}

export default Home;
