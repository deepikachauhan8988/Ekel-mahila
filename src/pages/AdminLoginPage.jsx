import React from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import ContactAccessibilityBar from '../components/ContactAccessibilityBar.jsx';

/** Converted from the supplied admin-login.html; original wording and structure retained. */
export default function AdminLoginPage() {
  return (
    <div className="scheme-detail-page">
       <ContactAccessibilityBar /> <SiteHeader /> <main id="main-content">
  <section className="admin-login-section">
    <div className="registration-container">
      <div className="admin-login-layout">
        <div className="admin-login-intro">
          <div className="admin-login-scheme-carousel" data-admin-scheme-carousel="" role="img" aria-label="UWCDS की सात योजनाओं की तस्वीरें">
            <figure className="admin-login-scheme-slide is-active" data-admin-scheme-slide="" aria-hidden="false">
              <img src="/assets/images/मुख्यमंत्री एकल महिला स्वरोजगार योजना.JPG.jpeg" alt="" />
              <figcaption>मुख्यमंत्री एकल महिला स्वरोजगार योजना</figcaption>
            </figure>
            <figure className="admin-login-scheme-slide" data-admin-scheme-slide="" aria-hidden="true">
              <img src="/assets/images/उत्तराखण्ड महिला समेकित विकास योजना (1).jpg.jpeg" alt="" />
              <figcaption>उत्तराखण्ड महिला समेकित विकास योजना</figcaption>
            </figure>
            <figure className="admin-login-scheme-slide" data-admin-scheme-slide="" aria-hidden="true">
              <img src="/assets/images/मुख्यमंत्री महिला सतत् आजीविका योजना.jpeg" alt="" />
              <figcaption>मुख्यमंत्री महिला सतत आजीविका योजना</figcaption>
            </figure>
            <figure className="admin-login-scheme-slide" data-admin-scheme-slide="" aria-hidden="true">
              <img src="/assets/images/सैनेटरी नैपकिन वैंण्डिंग मशीन (1).jpeg" alt="" />
              <figcaption>मेरी सहेली सैनेटरी नैपकिन योजना</figcaption>
            </figure>
            <figure className="admin-login-scheme-slide" data-admin-scheme-slide="" aria-hidden="true">
              <img src="/assets/images/मुख्यमंत्री महिला एवं बाल बहुमुखी सहायता निधि.JPG.jpeg" alt="" />
              <figcaption>आंगनवाड़ी कल्याण कोष</figcaption>
            </figure>
            <figure className="admin-login-scheme-slide" data-admin-scheme-slide="" aria-hidden="true">
              <img src="/assets/images/बाल कल्याण निधि  (1).JPG.jpeg" alt="" />
              <figcaption>बाल कल्याण निधि</figcaption>
            </figure>
            <figure className="admin-login-scheme-slide" data-admin-scheme-slide="" aria-hidden="true">
              <img src="/assets/images/मुख्यमंत्री महिला एवं बाल बहुमुखी सहायता निधि.JPG.jpeg" alt="" />
              <figcaption>मुख्यमंत्री महिला एवं बाल बहुमुखी निधि</figcaption>
            </figure>
            <div className="admin-login-scheme-indicators" aria-hidden="true"> <span className="is-current"></span><span></span><span></span><span></span><span></span><span></span><span></span> </div>
          </div>
          <div className="admin-login-intro-copy" lang="en">
            <p className="scheme-detail-kicker">Official administrative access</p>
            <h1>UWCDS</h1>
            <p className="admin-login-full-name">Uttarakhand Women and Child Development Society</p>
            <p>Choose a role to securely sign in to a Directorate or Society account.</p>
          </div>
        </div>
        <div className="admin-login-grid">
          <section className="admin-login-card" aria-labelledby="admin-login-title" lang="en">
            <div className="admin-login-card-header">
              <span className="admin-login-icon" aria-hidden="true"><i className="fa-solid fa-building-columns"></i></span>
              <div>
                <h2 id="admin-login-title">Admin Sign In</h2>
                <p>Select your organization</p>
              </div>
            </div>
            <form className="admin-login-form" data-admin-login-form="" aria-describedby="admin-login-demo-notice">
              <fieldset className="admin-login-role-switch"> <legend>Login role</legend> <label><input type="radio" name="admin-role" value="directorate" checked /><span lang="en">Directorate</span></label> <label><input type="radio" name="admin-role" value="society" /><span lang="en">Society</span></label> <label><input type="radio" name="admin-role" value="dpo" /><span lang="en">DPO</span></label> </fieldset>
              <div data-admin-otp-step="mobile"> <label className="field"><span>Mobile number</span><input name="mobile" type="tel" inputMode="numeric" autoComplete="tel" pattern="[6-9][0-9]{9}" maxLength="10" required placeholder="Enter your 10-digit mobile number" /></label> <button className="admin-login-submit" type="submit">Send OTP</button> </div>
              <div className="admin-login-otp-step" data-admin-otp-step="code" hidden>
                <p className="admin-login-otp-prompt">Enter the 6-digit OTP for <strong data-admin-otp-mobile=""></strong>.</p>
                <label className="field"><span>One-time password (OTP)</span><input name="otp" type="text" inputMode="numeric" autoComplete="one-time-code" pattern="[0-9]{6}" minlength="6" maxLength="6" required disabled placeholder="Enter 6-digit OTP" /></label>
                <button className="admin-login-submit" type="submit">Verify OTP & Sign In</button>
                <button className="admin-login-secondary" type="button" data-admin-back-to-mobile="">Change mobile number</button>
              </div>
              <p className="admin-login-notice" id="admin-login-demo-notice">Demo only: OTP delivery and account authentication are not connected. No SMS will be sent and you will not be signed in.</p>
              <p className="admin-login-status" data-admin-login-status="" role="status" aria-live="polite" hidden></p>
            </form>
          </section>
        </div>
      </div>
      <p className="admin-login-footer-note" lang="en"><i className="fa-solid fa-lock" aria-hidden="true"></i> Authorized Directorate and Society personnel only.</p>
    </div>
  </section>
</main> <footer className="reference-footer">
  <div className="reference-container reference-footer-inner">
    <a className="reference-footer-brand" href="/"><img src="/assets/images/uk_logo.jpeg" alt="" /><span><strong>UWCDS</strong><br />Uttarakhand Women & Child Development Society</span></a>
    <div className="reference-footer-links"><strong>महत्वपूर्ण लिंक</strong><a href="/">मुखपृष्ठ</a><a href="/#yojana">हमारी योजनाएँ</a></div>
    <p className="reference-footer-motto">सशक्त नारी · समृद्ध उत्तराखंड</p>
  </div>
</footer> 
    </div>
  );
}
