import React from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import ContactAccessibilityBar from '../components/ContactAccessibilityBar.jsx';

/** Converted from the supplied login.html; original wording and structure retained. */
export default function LoginPage() {
  return (
    <div className="registration-page">
       <ContactAccessibilityBar /> <SiteHeader /> <main id="main-content">
  <section className="login-section">
    <div className="registration-container">
      <div className="login-card">
        <div className="login-header">
          <div className="login-logo"><img src="/assets/images/uk_logo.jpeg" alt="" /></div>
          <p className="login-kicker" lang="en">Applicant portal</p>
          <h1>आवेदक लॉगिन</h1>
          <p className="login-subtitle">अपने पंजीकृत मोबाइल नम्बर और पासवर्ड से लॉगिन करें।</p>
        </div>
        <form className="login-form" id="password-login-form" noValidate>
          <div className="form-notice">
            <span aria-hidden="true"><i className="fa-solid fa-circle-info"></i></span>
            <p>लॉगिन सेवा अभी इस साइट से जुड़ी नहीं है। यह फॉर्म आपके विवरण कहीं नहीं भेजता।</p>
          </div>
          <div className="fields-grid"> <label className="field"> <span>मोबाइल नम्बर <b>*</b></span> <input name="mobile" type="tel" inputMode="numeric" autoComplete="username" pattern="[6-9][0-9]{9}" maxLength="10" required placeholder="10 अंकों का मोबाइल नम्बर" /> </label> <label className="field"> <span>पासवर्ड <b>*</b></span> <input name="password" type="password" autoComplete="current-password" required placeholder="अपना पासवर्ड दर्ज करें" /> </label> </div>
          <div className="login-actions"> <button className="btn btn-primary" type="submit"><i className="fa-solid fa-right-to-bracket" aria-hidden="true"></i> लॉगिन</button> </div>
          <div className="submission-message" data-password-login-message="" role="status" hidden></div>
        </form>
        <div className="login-links"> <a className="text-link" href="/registration">नया पंजीकरण</a> <span aria-hidden="true">|</span> <a className="text-link" href="/">मुखपृष्ठ पर वापस जाएं</a> </div>
      </div>
      <aside className="login-sidebar" aria-label="लॉगिन सहायता">
        <div className="sidebar-card">
          <h3><i className="fa-solid fa-circle-info" aria-hidden="true"></i> लॉगिन सहायता</h3>
          <p>अपने खाते में प्रवेश के लिए पंजीकरण में उपयोग किया गया मोबाइल नम्बर और पासवर्ड भरें।</p>
          <ul>
            <li>मोबाइल नम्बर 10 अंकों का दर्ज करें।</li>
            <li>लॉगिन सेवा उपलब्ध न होने पर विभागीय सहायता लें।</li>
          </ul>
        </div>
        <div className="sidebar-card sidebar-card-tint">
          <h3><i className="fa-solid fa-user-plus" aria-hidden="true"></i> पहली बार आए हैं?</h3>
          <p>आवेदन शुरू करने के लिए पहले पंजीकरण करें।</p>
          <a href="/registration">पंजीकरण पृष्ठ पर जाएं</a>
        </div>
      </aside>
    </div>
  </section>
</main> <SiteFooter />  
    </div>
  );
}
