import React from 'react';

function Contact() {
  return (
    <div>
      <div className="page-header">
        <h1>Contact Us</h1>
        <p>Get in touch with the team at Aurorascape Development.</p>
      </div>
      
      <div className="contact-grid">
        <a href="mailto:founder@aurorascapedevelopment.dev" className="contact-card">
          <h3>Founder</h3>
          <p>founder@aurorascapedevelopment.dev</p>
        </a>
        
        <a href="mailto:manager@aurorascapedevelopment.dev" className="contact-card">
          <h3>Manager</h3>
          <p>manager@aurorascapedevelopment.dev</p>
        </a>
        
        <a href="mailto:associate@aurorascapedevelopment.dev" className="contact-card">
          <h3>Associate</h3>
          <p>associate@aurorascapedevelopment.dev</p>
        </a>
      </div>
    </div>
  );
}

export default Contact;
