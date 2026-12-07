import React, { useEffect, useRef, useState } from 'react';
import SiteFooter from '../components/SiteFooter.jsx';
import ContactAccessibilityBar from '../components/ContactAccessibilityBar.jsx';
import UserHeader from '../components/UserHeader.jsx';
import UserLeftNav from '../components/UserLeftNav.jsx';
import { getMyRegistration } from '../services/authApi.js';

const DISTRICT_LABELS = {
  almora: 'अल्मोड़ा',
  bageshwar: 'बागेश्वर',
  chamoli: 'चमोली',
  champawat: 'चम्पावत',
  dehradun: 'देहरादून',
  haridwar: 'हरिद्वार',
  nainital: 'नैनीताल',
  'pauri garhwal': 'पौड़ी गढ़वाल',
  pithoragarh: 'पिथौरागढ़',
  rudraprayag: 'रुद्रप्रयाग',
  'tehri garhwal': 'टिहरी गढ़वाल',
  'udham singh nagar': 'ऊधम सिंह नगर',
  uttarkashi: 'उत्तरकाशी',
};

/** Converted from the supplied userdashboard.html; original wording and structure retained. */
export default function UserDashboardPage() {
  const applicationFormRef = useRef(null);
  const [registrationMessage, setRegistrationMessage] = useState('पंजीकरण विवरण लोड हो रहा है…');
  const [registrationError, setRegistrationError] = useState(false);
  const [maskedAadhaar, setMaskedAadhaar] = useState('');

  useEffect(() => {
    let isMounted = true;

    getMyRegistration()
      .then((registration) => {
        if (!isMounted) return;
        if (!registration) {
          setRegistrationMessage('कोई पंजीकरण विवरण नहीं मिला।');
          return;
        }

        const form = applicationFormRef.current;
        const fillField = (name, value) => {
          if (typeof value !== 'string' || !value.trim()) return;
          const field = form?.elements.namedItem(name);
          if (field && !field.value) field.value = value.trim();
        };

        fillField('fullName', registration.mahila_name);
        fillField('mobile', registration.mobile);
        fillField('email', registration.email);
        form?.elements.namedItem('fullName')?.dispatchEvent(new Event('input', { bubbles: true }));

        const district = typeof registration.district === 'string'
          ? DISTRICT_LABELS[registration.district.trim().toLowerCase()]
          : '';
        fillField('district', district);

        if (typeof registration.adhar_no === 'string') {
          const aadhaar = registration.adhar_no.trim();
          if (/^\d{12}$/.test(aadhaar)) {
            fillField('aadhaar', aadhaar);
          } else {
            setMaskedAadhaar(aadhaar);
          }
        }

        setRegistrationMessage('पंजीकरण विवरण सफलतापूर्वक लोड हुआ।');
      })
      .catch((error) => {
        if (!isMounted) return;
        setRegistrationError(true);
        setRegistrationMessage(error.message || 'पंजीकरण विवरण लोड नहीं हो सका।');
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <div className="registration-page user-dashboard-page">
       <ContactAccessibilityBar /> <UserHeader />
  <div className="user-dashboard-shell">
    <UserLeftNav />
    <main className="user-dashboard-main" id="main-content">
  <section className="application-section registration-application">
    <div className="registration-container application-layout registration-layout">
      <div className="registration-content">
        <div className="registration-process-card registration-process-top">
          <h2>आवेदन प्रक्रिया</h2>
          <a href="#step-title-1"><span><i className="fa-solid fa-user" aria-hidden="true"></i></span><b>व्यक्तिगत<br />जानकारी</b></a>
          <a href="#step-title-2"><span><i className="fa-solid fa-briefcase" aria-hidden="true"></i></span><b>पात्रता, आय,<br />व्यवसाय एवं परियोजना</b></a>
          <a href="#step-title-3"><span><i className="fa-solid fa-file-upload" aria-hidden="true"></i></span><b>दस्तावेज<br />एवं घोषणा</b></a>
          <a href="#business-details-title" data-process-business=""><span><i className="fa-solid fa-store" aria-hidden="true"></i></span><b>व्यवसाय विवरण<br />सम्बन्धी प्रपत्र</b></a>
        </div>
        <form className="application-card registration-form" id="application-form" data-single-page noValidate ref={applicationFormRef}>
          <div className="form-topline">
            <div>
              <p className="section-kicker">मुख्यमंत्री एकल महिला स्वरोजगार योजना</p>
              <h2>आवेदक का विवरण</h2>
            </div>
            <span className="required-note"><b aria-hidden="true">*</b> अनिवार्य जानकारी</span>
          </div>
          <div className="form-notice">
            <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
            <p>कृपया जानकारी अपने प्रमाण-पत्रों के अनुसार भरें। <b>इस प्रारूप से आवेदन जमा नहीं होता।</b></p>
          </div>
          <section className="form-step is-visible" data-form-step="0" aria-labelledby="step-title-1">
            <div className="form-step-heading">
              <span aria-hidden="true">01</span>
              <h3 id="step-title-1">व्यक्तिगत जानकारी</h3>
              <p>आवेदक की पहचान और स्थायी पते का विवरण।</p>
              <p className="form-hint" role={registrationError ? 'alert' : 'status'}>{registrationMessage}</p>
            </div>
            <div className="fields-grid"> <label className="field"><span>महिला का नाम <b>*</b></span><input name="fullName" type="text" autoComplete="name" required placeholder="प्रमाण-पत्र के अनुसार नाम" /></label> <label className="field"><span>पिता / पति का नाम <b>*</b></span><input name="guardianName" type="text" required placeholder="पिता या पति का पूरा नाम" /></label> <label className="field"><span>माता का नाम <b>*</b></span><input name="motherName" type="text" required placeholder="माता का पूरा नाम" /></label> <label className="field"><span>ग्राम / वार्ड का नाम <b>*</b></span><input name="villageWard" type="text" autoComplete="address-level3" required placeholder="गांव या वार्ड का नाम" /></label> <label className="field"><span>बाल विकास परियोजना का नाम <b>*</b></span><input name="developmentProject" type="text" required placeholder="परियोजना का नाम" /></label> <label className="field"><span>जनपद का नाम <b>*</b></span><select name="district" required><option value="">जनपद चुनें</option><option>अल्मोड़ा</option><option>बागेश्वर</option><option>चमोली</option><option>चम्पावत</option><option>देहरादून</option><option>हरिद्वार</option><option>नैनीताल</option><option>पौड़ी गढ़वाल</option><option>पिथौरागढ़</option><option>रुद्रप्रयाग</option><option>टिहरी गढ़वाल</option><option>ऊधम सिंह नगर</option><option>उत्तरकाशी</option></select></label> <label className="field"><span>आधार कार्ड संख्या <b>*</b></span><input name="aadhaar" type="text" inputMode="numeric" autoComplete="off" pattern="[0-9]{12}" maxLength="12" required placeholder="12 अंकों की संख्या" aria-describedby="aadhaar-hint" /><small id="aadhaar-hint">केवल 12 अंकों की संख्या दर्ज करें।{maskedAadhaar ? ` पंजीकृत आधार: ${maskedAadhaar}` : ''}</small></label> <label className="field"><span>मोबाइल नम्बर <b>*</b></span><input name="mobile" type="tel" inputMode="numeric" autoComplete="tel" pattern="[6-9][0-9]{9}" maxLength="10" required placeholder="10 अंकों का मोबाइल नम्बर" /></label> <label className="field"><span>ईमेल</span><input name="email" type="email" autoComplete="email" /></label> <label className="field"><span>जन्म तिथि (प्रमाण की प्रति संलग्न करें) <b>*</b></span><input name="birthDate" type="date" required /></label> </div>
          </section>
          <section className="form-step" data-form-step="1" aria-labelledby="step-title-2">
            <div className="form-step-heading">
              <span aria-hidden="true">02</span>
              <h3 id="step-title-2">पात्रता, आय, व्यवसाय एवं परियोजना</h3>
              <p>श्रेणी, आय, व्यवसाय चुनें और परियोजना लागत व अंशदान की जानकारी दें।</p>
            </div>
            <fieldset className="choice-fieldset">
              <legend>वर्ग / श्रेणी <b>*</b></legend>
              <p>एकल (निराश्रित) महिला, विधवा, परित्यक्ता, तलाकशुदा, किन्नर, अपराध एवं एसिड हमले से पीड़ित एकल (निराश्रित) महिलाओं व जिन महिलाओं के बच्चे अवयस्क / अविवाहित पुत्री हो, जो अकेले ही अपनी व अवयस्क बच्चों के पालन पोषण की जिम्मेदारी वहन कर रही हो व आर्थिक रूप से कमजोर हो। इसमें जिस वर्ग में हो, उसका उल्लेख करें।</p>
              <div className="category-options"> <label><input type="radio" name="category" value="एकल (निराश्रित) महिला" required /><span>एकल (निराश्रित) महिला</span></label> <label><input type="radio" name="category" value="विधवा" /><span>विधवा</span></label> <label><input type="radio" name="category" value="परित्यक्ता" /><span>परित्यक्ता</span></label> <label><input type="radio" name="category" value="तलाकशुदा" /><span>तलाकशुदा</span></label> <label><input type="radio" name="category" value="किन्नर" /><span>किन्नर</span></label> <label><input type="radio" name="category" value="अपराध एवं एसिड हमले से पीड़ित एकल (निराश्रित) महिलाओं" /><span>अपराध एवं एसिड हमले से पीड़ित एकल (निराश्रित) महिलाओं</span></label> <label><input type="radio" name="category" value="जिन महिलाओं के बच्चे अवयस्क / अविवाहित पुत्री हो, जो अकेले ही अपनी व अवयस्क बच्चों के पालन पोषण की जिम्मेदारी वहन कर रही हो व आर्थिक रूप से कमजोर हो" /><span>जिन महिलाओं के बच्चे अवयस्क / अविवाहित पुत्री हो, जो अकेले ही अपनी व अवयस्क बच्चों के पालन पोषण की जिम्मेदारी वहन कर रही हो व आर्थिक रूप से कमजोर हो</span></label> </div>
            </fieldset>
            <div className="fields-grid fields-grid-short"> <label className="field"><span>पारिवारिक आय <b>*</b></span><input name="familyIncome" type="number" min="0" step="1" inputMode="numeric" required placeholder="रुपयों में" /></label> <label className="field"><span>पेंशन का विवरण <small>(यदि लागू हो)</small></span><input name="pensionDetails" type="text" placeholder="जैसे: विधवा / दिव्यांग पेंशन" /></label> </div>
            <p className="form-hint">पारिवारिक आय और श्रेणी के प्रमाण-पत्र आवेदन के साथ संलग्न करें। पेंशन प्रमाण लागू होने पर साथ रखें।</p>
            <div className="fields-grid"> <label className="field"><span>चयनित व्यवसाय का नाम <b>*</b></span> <select name="business" required> <option value="">चयन करें</option> <option>कृषि</option><option>बागवानी</option><option>पशुपालन</option><option>कुक्कुट पालन</option><option>भेड़ / बकरी पालन</option><option>मत्स्य पालन</option><option>उद्यान</option><option>फल एवं खाद्य प्रसंस्करण</option><option>ब्यूटी पार्लर</option><option>बुटीक</option><option>रिपेयरिंग / अल्टरेशन / टेलरिंग</option><option>सौंदर्य प्रसाधन</option><option>जनरल स्टोर</option><option>जलपान / टिफिन सर्विस</option><option>कैंटीन / कैटरिंग</option><option>इलेक्ट्रीशियन</option><option>प्लंबर</option><option>डाटा एंट्री कार्य</option><option>कम्प्यूटर हार्डवेयर रिपेयरिंग</option><option>टेली कॉलिंग</option><option>हिन्दी कॉल सेंटर</option><option>अन्य इसी प्रकार के निजी व्यवसाय</option> </select> </label> </div>
            <fieldset className="choice-fieldset compact-choice">
              <legend>चयनित व्यवसाय हेतु पूर्व में किसी अन्य विभाग से धनराशि प्राप्त हुई है या नहीं <b>*</b></legend>
              <div className="inline-options"><label><input type="radio" name="otherDepartmentFunds" value="हाँ" required /><span>हाँ</span></label><label><input type="radio" name="otherDepartmentFunds" value="नहीं" /><span>नहीं</span></label></div>
            </fieldset>
            <div className="fields-grid fields-grid-short conditional-fields" data-funds-details="" hidden> <label className="field"><span>विभाग का नाम</span><input name="otherDepartmentName" type="text" placeholder="विभाग का नाम" /></label> <label className="field"><span>प्राप्त राशि (₹)</span><input name="otherDepartmentAmount" type="number" min="0" inputMode="numeric" placeholder="रुपयों में" /></label> </div>
            <fieldset className="choice-fieldset declaration-choice">
              <legend>इस सम्बन्ध में नोटरीकृत घोषणापत्र संलग्न है या नहीं <b>*</b></legend>
              <div className="inline-options"><label><input type="radio" name="notarizedDeclaration" value="हाँ" required /><span>हाँ</span></label><label><input type="radio" name="notarizedDeclaration" value="नहीं" /><span>नहीं</span></label></div>
            </fieldset>
            <fieldset className="choice-fieldset declaration-choice">
              <legend>इस सम्बन्ध में दोहरा लाभ सम्बन्धी नोटरीकृत स्वघोषणा प्रमाण पत्र संलग्न है या नहीं <b>*</b></legend>
              <div className="inline-options"><label><input type="radio" name="noDoubleBenefitDeclaration" value="हाँ" required /><span>हाँ</span></label><label><input type="radio" name="noDoubleBenefitDeclaration" value="नहीं" /><span>नहीं</span></label></div>
            </fieldset>
            <div className="fields-grid fields-grid-short"> <label className="field"><span>चयनित व्यवसाय से सम्बन्धित प्रशिक्षण / अनुभव प्राप्त है या नहीं <b>*</b></span><select name="experience" required><option value="">चयन करें</option><option value="हाँ">हाँ</option><option value="नहीं">नहीं</option></select></label> </div>
            <div className="fields-grid fields-grid-short application-cost-fields"> <label className="field"><span>योजना की प्रस्तावित कुल लागत / धनराशि रु० <b>*</b></span><input name="applicationProjectCost" type="number" min="1" step="1" inputMode="numeric" required placeholder="कुल लागत रुपयों में" /></label> <label className="field"><span>योजना के तहत सहयोग धनराशि की मांग (अधिकतम रु० 1.50 लाख) <b>*</b></span><input name="applicationSupportAmount" type="number" min="0" max="150000" step="1" inputMode="numeric" required placeholder="अधिकतम 1.50 लाख" /></label> <label className="field"><span>लाभार्थी द्वारा देय 25% का माध्यम (लोन अथवा निजी स्रोतों से) <b>*</b></span><select name="applicationContributionSource" required><option value="">चयन करें</option><option>लोन</option><option>निजी स्रोतों से</option></select></label> </div>
          </section>
          <section className="form-step" data-form-step="2" aria-labelledby="step-title-3">
            <div className="form-step-heading">
              <span aria-hidden="true">03</span>
              <h3 id="step-title-3">दस्तावेज एवं घोषणा</h3>
              <p>प्रमाण-पत्रों की साफ और पढ़ने योग्य प्रतियां अपलोड करें।</p>
            </div>
            <div className="fields-grid"> <label className="field upload-field"><span>स्वप्रमाणित फोटो <b>*</b></span><input name="photo" type="file" accept=".jpg,.jpeg,.png,.pdf" required data-file-name="" /><small data-file-label="">JPG, PNG या PDF · अधिकतम 5 MB</small></label> <label className="field upload-field"><span>स्थायी / मूल निवास प्रमाण पत्र (प्रति संलग्न करें) <b>*</b></span><input name="domicileProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> <label className="field upload-field"><span>जन्म तिथि (प्रमाण की प्रति संलग्न करें) <b>*</b></span><input name="birthProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> <label className="field upload-field"><span>वर्ग / श्रेणी (सम्बन्धित प्रमाण की प्रति संलग्न करें) <b>*</b></span><input name="categoryProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> <label className="field upload-field"><span>पारिवारिक आय (प्रति संलग्न करें) <b>*</b></span><input name="incomeProof" type="file" accept=".pdf,.jpg,.jpeg,.png" required data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> <label className="field upload-field" data-conditional-upload="pensionDetails" hidden><span>पेंशन प्रमाण (विधवा, परित्यक्ता, दिव्यांग आदि) <small>(विवरण भरने पर अनिवार्य)</small></span><input name="pensionProof" type="file" accept=".pdf,.jpg,.jpeg,.png" data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> <label className="field upload-field" data-conditional-upload="notarizedDeclaration" hidden><span>नोटरीकृत घोषणापत्र <small>(ऊपर हाँ चुनने पर अनिवार्य)</small></span><input name="notarizedProof" type="file" accept=".pdf,.jpg,.jpeg,.png" data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> <label className="field upload-field" data-conditional-upload="noDoubleBenefitDeclaration" hidden><span>दोहरा लाभ सम्बन्धी नोटरीकृत स्वघोषणा प्रमाण पत्र <small>(ऊपर हाँ चुनने पर अनिवार्य)</small></span><input name="noDoubleBenefitProof" type="file" accept=".pdf,.jpg,.jpeg,.png" data-file-name="" /><small data-file-label="">PDF, JPG या PNG · अधिकतम 5 MB</small></label> </div>
            <div className="applicant-declaration">
              <i className="fa-solid fa-check declaration-mark" aria-hidden="true"></i>
              <div>
                <strong>आवेदक की घोषणा</strong>
                <p>प्रमाणित किया जाता है कि मेरे द्वारा उपरोक्त में दी गई समस्त सूचना एवं संलग्न दस्तावेज सत्य और सही है। यदि उपरोक्त से सम्बन्धित जानकारी गलत पायी जाती है तो मेरा आवेदन निरस्त किया जा सकता है। जिसके लिये मैं स्वयं जिम्मेदार रहूँगी।</p>
              </div>
            </div>
            <div className="fields-grid fields-grid-short signature-fields"> <label className="field"><span>आवेदक का नाम <b>*</b></span><input name="declarantName" type="text" required placeholder="पूरा नाम" /></label> <label className="field"><span>महिला आवेदक के हस्ताक्षर <b>*</b></span><input name="signatureName" type="text" required placeholder="आवेदक के हस्ताक्षर" /></label> </div>
          </section>
          <div className="registration-form-actions"> <button className="registration-reset" type="reset"><i className="fa-solid fa-rotate-left" aria-hidden="true"></i> रीसेट करें</button> <button className="registration-submit" type="submit" data-submit-application=""><i className="fa-solid fa-paper-plane" aria-hidden="true"></i> आवेदन जमा करें</button> </div>
          <div className="submission-message" data-submission-message="" role="status" hidden></div>
        </form>
        <form className="application-card registration-form business-details-form" id="business-details-form" noValidate>
          <div className="business-form-header">
            <p className="section-kicker">मुख्यमंत्री एकल महिला स्वरोजगार योजना</p>
            <h2>पात्र महिला लाभार्थी के व्यवसाय विवरण सम्बन्धी प्रपत्र</h2>
          </div>
          <div className="form-notice">
            <i className="fa-solid fa-circle-info" aria-hidden="true"></i>
            <p>यह मुख्य आवेदन प्रारूप से अलग प्रपत्र है। पहले आवेदन और आवश्यक दस्तावेज जमा करने के बाद इसे भरें।</p>
          </div>
          <section className="business-details-section" aria-labelledby="business-details-title">
            <h3 id="business-details-title" className="visually-hidden">पात्र महिला लाभार्थी के व्यवसाय विवरण सम्बन्धी प्रपत्र</h3>
            <div className="fields-grid"> <label className="field"><span>महिला आवेदक का नाम</span><input name="businessApplicantName" type="text" readOnly data-applicant-name="" /></label> <label className="field"><span>व्यवसाय का नाम <b>*</b></span><input name="businessName" type="text" required /></label> </div>
            <fieldset className="choice-fieldset">
              <legend>व्यवसाय / रोजगार स्थल का पूर्ण पता <b>*</b></legend>
              <div className="fields-grid business-address-grid"> <label className="field"><span>जनपद <b>*</b></span><select name="businessDistrict" required><option value="">जनपद चुनें</option><option>अल्मोड़ा</option><option>बागेश्वर</option><option>चमोली</option><option>चम्पावत</option><option>देहरादून</option><option>हरिद्वार</option><option>नैनीताल</option><option>पौड़ी गढ़वाल</option><option>पिथौरागढ़</option><option>रुद्रप्रयाग</option><option>टिहरी गढ़वाल</option><option>ऊधम सिंह नगर</option><option>उत्तरकाशी</option></select></label> <label className="field"><span>विकासखण्ड / तहसील <b>*</b></span><input name="businessBlock" type="text" required /></label> <label className="field"><span>ग्राम / मोहल्ला / तोक <b>*</b></span><input name="businessLocality" type="text" required /></label> </div>
            </fieldset>
            <fieldset className="choice-fieldset">
              <legend>दुकान / कार्यस्थल का विवरण <b>*</b></legend>
              <div className="inline-options"> <label><input type="radio" name="workplaceType" value="स्वयं का स्वामित्व" required /><span>स्वयं का स्वामित्व</span></label> <label><input type="radio" name="workplaceType" value="किराये का" /><span>किराये का</span></label> </div>
            </fieldset>
            <div className="fields-grid fields-grid-short conditional-fields" data-rent-details="" hidden> <label className="field"><span>यदि किराये पर, तो किराये की अनुमानित वार्षिक दर (₹) <b>*</b></span><input name="annualRent" type="number" min="0" step="1" inputMode="numeric" placeholder="वार्षिक किराया रुपयों में" /></label> </div>
            <h4>5. व्यवसाय / रोजगार हेतु कुल प्रस्तावित लागत का विवरण</h4>
            <div className="fields-grid fields-grid-short cost-fields">
              <label className="field"><span>व्यवसाय / रोजगार की कुल प्रस्तावित धनराशि रु० <b>*</b></span><input name="projectCost" type="number" min="1" step="1" inputMode="numeric" required placeholder="कुल लागत रुपयों में" /></label>
              <label className="field"><span>सहयोग धनराशि की मांग 75% (अधिकतम रु० 1.50 लाख) <b>*</b></span><input name="supportAmount" type="number" min="0" max="150000" step="1" inputMode="numeric" required placeholder="अधिकतम 1.50 लाख" /></label>
              <label className="field"><span>लाभार्थी द्वारा देय 25% अंशदान (बैंक ऋण अथवा निजी स्रोतों से) <b>*</b></span><input name="contribution" type="number" min="0" step="1" inputMode="numeric" required placeholder="रुपयों में" /></label>
              <div className="contribution-note" data-contribution-note="">परियोजना लागत का कम-से-कम 25% लाभार्थी का योगदान होना चाहिए।</div>
            </div>
            <fieldset className="choice-fieldset">
              <legend>लाभार्थी द्वारा देय 25% अंशदान का स्रोत <b>*</b></legend>
              <div className="inline-options"> <label><input type="radio" name="contributionSource" value="बैंक ऋण" required /><span>बैंक ऋण</span></label> <label><input type="radio" name="contributionSource" value="निजी स्रोतों से" /><span>निजी स्रोतों से</span></label> </div>
            </fieldset>
            <div className="fields-grid fields-grid-short conditional-fields" data-bank-loan-details="" hidden> <label className="field"><span>बैंक ऋण (25%) लिये जाने की दशा में बैंक का विवरण <b>*</b></span><textarea name="bankLoanDetails" rows="3" placeholder="बैंक का नाम और ऋण का विवरण"></textarea></label> </div>
            <div className="fields-grid"> <label className="field"><span>प्रथम किश्त निर्गत किये जाने हेतु आवेदक महिला के आधार से लिंक बैंक खाते का पूर्ण विवरण <b>*</b></span><textarea name="linkedBankAccountDetails" rows="3" required placeholder="बैंक, शाखा, खाता संख्या और IFSC का विवरण"></textarea></label> <label className="field"><span>उक्त बैंक खाते में महिला लाभार्थी के 25% स्वयं के अंशदान अथवा बैंक ऋण का विवरण <b>*</b></span><textarea name="contributionAccountDetails" rows="3" required></textarea></label> </div>
            <div className="business-materials">
              <h4>6. परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री का विवरण</h4>
              <div className="business-materials-table-wrap">
                <table className="business-materials-table">
                  <caption className="visually-hidden">परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री का विवरण</caption>
                  <thead>
                    <tr>
                      <th scope="col">क्रसं</th>
                      <th scope="col">परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री</th>
                      <th scope="col">कुल प्रस्तावित लागत (₹)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">1</th>
                      <td><input type="text" name="materialDescription1" aria-label="परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री 1" /></td>
                      <td><input type="number" min="0" step="1" inputMode="numeric" name="materialCost1" data-material-cost="" aria-label="कुल प्रस्तावित लागत, सामग्री 1" /></td>
                    </tr>
                    <tr>
                      <th scope="row">2</th>
                      <td><input type="text" name="materialDescription2" aria-label="परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री 2" /></td>
                      <td><input type="number" min="0" step="1" inputMode="numeric" name="materialCost2" data-material-cost="" aria-label="कुल प्रस्तावित लागत, सामग्री 2" /></td>
                    </tr>
                    <tr>
                      <th scope="row">3</th>
                      <td><input type="text" name="materialDescription3" aria-label="परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री 3" /></td>
                      <td><input type="number" min="0" step="1" inputMode="numeric" name="materialCost3" data-material-cost="" aria-label="कुल प्रस्तावित लागत, सामग्री 3" /></td>
                    </tr>
                    <tr>
                      <th scope="row">4</th>
                      <td><input type="text" name="materialDescription4" aria-label="परिसम्पत्ति एवं अन्य व्यावसायिक सामग्री 4" /></td>
                      <td><input type="number" min="0" step="1" inputMode="numeric" name="materialCost4" data-material-cost="" aria-label="कुल प्रस्तावित लागत, सामग्री 4" /></td>
                    </tr>
                    <tr>
                      <th scope="row">5</th>
                      <td><label className="visually-hidden" htmlFor="other-material">अन्य आवश्यक सामग्री</label><input id="other-material" type="text" name="otherMaterial" value="अन्य आवश्यक सामग्री" readOnly /></td>
                      <td><input type="number" min="0" step="1" inputMode="numeric" name="otherMaterialCost" data-material-cost="" aria-label="कुल प्रस्तावित लागत, अन्य आवश्यक सामग्री" /></td>
                    </tr>
                  </tbody>
                  <tfoot>
                    <tr>
                      <th scope="row" colSpan="2">कुल योग</th>
                      <td><output data-material-total="">0</output></td>
                    </tr>
                  </tfoot>
                </table>
              </div>
              <p className="form-hint">सामग्री का कुल योग, ऊपर दर्ज की गई प्रस्तावित कुल लागत से मिलाएँ।</p>
            </div>
          </section>
          <div className="registration-form-actions"> <button className="registration-reset" type="reset"><i className="fa-solid fa-rotate-left" aria-hidden="true"></i> रीसेट करें</button> <button className="registration-submit" type="submit"><i className="fa-solid fa-paper-plane" aria-hidden="true"></i> व्यवसाय विवरण जमा करें</button> </div>
          <div className="submission-message" data-business-submission-message="" role="status" hidden></div>
        </form>
      </div>
      <aside className="application-sidebar registration-sidebar" id="form-help">

        <div className="sidebar-card sidebar-card-tint">
          <p className="section-kicker">योजना की मुख्य जानकारी</p>
          <div className="sidebar-stat"><i className="fa-solid fa-indian-rupee-sign" aria-hidden="true"></i><strong>₹1.5 लाख</strong><span>तक मांगी गई सहायता</span></div>
          <div className="sidebar-stat"><i className="fa-solid fa-percent" aria-hidden="true"></i><strong>25%</strong><span>लाभार्थी का योगदान</span></div>
        </div>
        <a className="sidebar-back" href="/"><i className="fa-solid fa-arrow-left" aria-hidden="true"></i> योजना के मुखपृष्ठ पर जाएं</a>
      </aside>
    </div>
  </section>
</main>
  </div>
  <SiteFooter />
    </div>
  );
}

