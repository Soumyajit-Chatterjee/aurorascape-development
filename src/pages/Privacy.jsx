import React from 'react';

function Privacy() {
  return (
    <div className="page-content">
      <div className="page-header">
        <h1>Privacy Policy</h1>
        <p>Effective Date: {new Date().toLocaleDateString()}</p>
      </div>
      
      <section>
        <h2>1. Introduction</h2>
        <p>Welcome to Aurorascape Development. We operate with the highest standards of discretion and security. This Privacy Policy sets out how we collect, use, process, and protect your personal data when you interact with our services, website, and communications. Our commitment is to ensure that your privacy is protected and that your data is handled with the utmost confidentiality.</p>
      </section>
      
      <section>
        <h2>2. Information We Collect</h2>
        <p>In the course of providing premium software services, we may collect various forms of data. This includes but is not limited to: identity data (name, title, corporate affiliation), contact data (email address, secure communication handles, telephone numbers, physical address), and technical data (IP addresses, encrypted session details). We only collect information strictly necessary to facilitate our exclusive services.</p>
      </section>
      
      <section>
        <h2>3. How We Use Your Information</h2>
        <p>We use your personal data to fulfill our contractual obligations and to provide you with a highly customized digital experience. Your information enables us to communicate securely, manage project specifications, deploy bespoke software solutions, and adhere to necessary legal or regulatory obligations. We do not engage in unauthorized profiling, and we categorically do not sell your data to third parties.</p>
      </section>
      
      <section>
        <h2>4. Data Security & Storage</h2>
        <p>Security is the cornerstone of Aurorascape Development. We employ enterprise-grade, state-of-the-art security measures to prevent your personal data from being accidentally lost, used, accessed in an unauthorized way, altered, or disclosed. Access to your personal data is strictly limited to our partners, associates, and appointed contractors who have a strict business need to know, all bound by rigorous non-disclosure agreements.</p>
      </section>
      
      <section>
        <h2>5. Data Retention</h2>
        <p>We will only retain your personal data for as long as necessary to fulfill the purposes we collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements. Upon the conclusion of our engagement, all sensitive project data is securely archived or permanently erased in accordance with our strict data lifecycle policies.</p>
      </section>
      
      <section>
        <h2>6. Your Legal Rights</h2>
        <p>Under certain circumstances, you have rights under data protection laws in relation to your personal data. These include the right to request access, correction, erasure, or restriction of processing of your personal data. If you wish to exercise any of the rights set out above, please contact our management team.</p>
      </section>
      
      <section>
        <h2>7. Contact</h2>
        <p>If you have any questions or require further clarification regarding this Privacy Policy or our data protection practices, please contact our founder directly at: <strong>founder@aurorascapedevelopment.dev</strong></p>
      </section>
    </div>
  );
}

export default Privacy;
