import React from 'react';
import SiteHeader from '../components/SiteHeader.jsx';
import SiteFooter from '../components/SiteFooter.jsx';
import ContactAccessibilityBar from '../components/ContactAccessibilityBar.jsx';

/** Converted from the supplied Registration.html; original wording and structure retained. */
export default function RegistrationPage() {
  return (
    <div className="registration-page">
       <ContactAccessibilityBar /> <SiteHeader /> <main id="main-content">
  <section className="registration-hero" aria-labelledby="registration-title">
    <div className="registration-container registration-hero-inner">
      <div>
        <h1 id="registration-title">मुख्यमंत्री एकल महिला<br />स्वरोजगार योजना</h1>
        <p>प्रारंभिक पंजीकरण</p>
      </div>
      <svg className="registration-hero-art" viewBox="0 0 430 140" aria-hidden="true"> <path d="M0 139 93 58l37 33 51-65 86 83 39-41 71 59 53-38v51H0Z" fill="#c6d3ff" opacity=".8"></path> <path d="m93 58 22 20 15 13 51-65 39 38-18-8-17 18-14-13-41 54-18-28-20 1-19-20-24 19Z" fill="#f3f5ff" opacity=".9"></path> <path d="M309 136c7-21 17-33 33-38-11-8-17-20-14-35 3-20 18-33 36-32 19 1 32 17 30 37-1 13-9 24-19 31 16 6 27 19 34 37l4 4h-108Z" fill="#142b9a"></path> <path d="M350 37c5 7 11 12 21 15m-38 8c5 1 8 0 11-2m24 7c-5 5-11 7-18 6m4 10c6 0 11-2 15-6" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"></path> <path d="M0 121c70-20 105-18 159 0 57 19 100 19 153-2 42-16 82-20 118-9" fill="none" stroke="#e6eaff" strokeWidth="3" opacity=".8"></path> </svg>
    </div>
  </section>
  <section className="application-section registration-application">
    <div className="registration-container">
      <div className="registration-content registration-centered-content">
        <form className="application-card registration-form" id="registration-form" noValidate>
          <div className="business-form-header">
            <p className="section-kicker">मुख्यमंत्री एकल महिला स्वरोजगार योजना</p>
            <h2>आवेदक का पंजीकरण</h2>
          </div>
          <div className="form-notice">
            <span aria-hidden="true"><i className="fa-solid fa-circle-info"></i></span>
            <p>कृपया अपनी जानकारी प्रमाण-पत्रों के अनुसार भरें। <b>यह प्रारूप अभी ऑनलाइन जमा नहीं होता।</b></p>
          </div>
          <section className="form-step is-visible" aria-labelledby="registration-step-title">
            <div className="form-step-heading">
              <span aria-hidden="true">01</span>
              <h3 id="registration-step-title">व्यक्तिगत जानकारी</h3>
              <p>पंजीकरण के लिए सभी विवरण भरें।</p>
            </div>
            <div className="fields-grid"> <label className="field"> <span>महिला का नाम <b>*</b></span> <input name="fullName" type="text" autoComplete="name" required placeholder="पूरा नाम" /> </label> <label className="field"> <span>मोबाइल नम्बर <b>*</b></span> <input name="mobile" type="tel" inputMode="numeric" autoComplete="tel" pattern="[6-9][0-9]{9}" maxLength="10" required placeholder="10 अंकों का मोबाइल नम्बर" /> </label> <label className="field"> <span>आधार कार्ड संख्या <b>*</b></span> <input name="aadhaar" type="text" inputMode="numeric" autoComplete="off" pattern="[0-9]{12}" maxLength="12" required placeholder="12 अंकों की संख्या" aria-describedby="aadhaar-hint" /> <small id="aadhaar-hint">केवल 12 अंकों की संख्या दर्ज करें।</small> </label> <label className="field"> <span>जनपद <b>*</b></span> <select name="district" autoComplete="address-level1" required> <option value="">जनपद चुनें</option> <option value="अल्मोड़ा">अल्मोड़ा</option> <option value="बागेश्वर">बागेश्वर</option> <option value="चमोली">चमोली</option> <option value="चम्पावत">चम्पावत</option> <option value="देहरादून">देहरादून</option> <option value="हरिद्वार">हरिद्वार</option> <option value="नैनीताल">नैनीताल</option> <option value="पौड़ी गढ़वाल">पौड़ी गढ़वाल</option> <option value="पिथौरागढ़">पिथौरागढ़</option> <option value="रुद्रप्रयाग">रुद्रप्रयाग</option> <option value="टिहरी गढ़वाल">टिहरी गढ़वाल</option> <option value="ऊधम सिंह नगर">ऊधम सिंह नगर</option> <option value="उत्तरकाशी">उत्तरकाशी</option> </select> </label> </div>
          </section>
          <div className="registration-form-actions"> <button className="registration-submit" type="submit"><i className="fa-solid fa-circle-check" aria-hidden="true"></i> रजिस्टर करें</button> </div>
          <div className="submission-message" data-registration-message="" role="status" hidden></div>
        </form>
      </div>
    </div>
  </section>
</main> <SiteFooter />  
    </div>
  );
}
