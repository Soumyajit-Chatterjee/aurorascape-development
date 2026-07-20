import React from 'react';

function Terms() {
  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Terms and Conditions</h1>
        <p>Effective Date: {new Date().toLocaleDateString()}</p>
      </div>
      
      <section>
        <h2>1. Acceptance of Terms</h2>
        <p>By accessing the website and utilizing the services provided by Aurorascape Development ("we", "us", "our"), you represent that you have read, understood, and agreed to be bound by these Terms and Conditions. These terms govern the relationship between Aurorascape Development and our exclusive clientele. If you do not agree with any part of these terms, you must not use our services.</p>
      </section>
      
      <section>
        <h2>2. Professional Services</h2>
        <p>Aurorascape Development offers bespoke software development, architecture, and consulting services tailored primarily for high-net-worth individuals and private corporate entities. All services are rendered under a separate, formal Master Services Agreement (MSA) or Statement of Work (SOW). These terms govern general interactions and preliminary engagements.</p>
      </section>
      
      <section>
        <h2>3. Confidentiality and Discretion</h2>
        <p>Given the nature of our clientele, absolute discretion is guaranteed. Both parties agree to maintain strict confidentiality regarding the existence of the relationship and the nature of the projects discussed. This confidentiality survives the termination of any formal agreement. We employ military-grade encryption and secure channels for all sensitive communications.</p>
      </section>
      
      <section>
        <h2>4. Intellectual Property Rights</h2>
        <p>Unless explicitly stated in a bespoke MSA, all intellectual property rights concerning pre-existing materials, methodologies, and general knowledge utilized in the development process remain the sole property of Aurorascape Development. Custom deliverables will be transferred to the client upon full receipt of payment, subject strictly to the terms outlined in the specific project contract.</p>
      </section>
      
      <section>
        <h2>5. Limitation of Liability</h2>
        <p>To the maximum extent permitted by applicable law, in no event shall Aurorascape Development, its founders, managers, or associates be liable for any indirect, punitive, incidental, special, or consequential damages, including without limitation damages for loss of profits, goodwill, use, data, or other intangible losses, arising out of or relating to the use of, or inability to use, our services.</p>
      </section>
      
      <section>
        <h2>6. Termination</h2>
        <p>We reserve the right to terminate or suspend access to our services immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms. Upon termination, your right to use the service will cease immediately.</p>
      </section>
      
      <section>
        <h2>7. Governing Law</h2>
        <p>These Terms shall be governed and construed in accordance with the prevailing laws applicable to international software contracting, without regard to its conflict of law provisions. Any dispute arising from these terms will be handled in exclusive jurisdiction appropriate for high-value contractual arbitration.</p>
      </section>
      
      <section>
        <h2>8. Contact Information</h2>
        <p>For inquiries relating to our legal terms, partnerships, or general inquiries, please direct correspondence to: <strong>manager@aurorascapedevelopment.dev</strong></p>
      </section>
    </div>
  );
}

export default Terms;
