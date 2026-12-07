import React from 'react';

export default function UserHeader() {
  return (
    <header className="user-dashboard-header">
      <a className="user-dashboard-brand" href="/" aria-label="UWCDS homepage">
        <img src="/assets/images/uk_logo.jpeg" alt="" />
        <span>
          <strong>UWCDS</strong>
          <small>Applicant Portal</small>
        </span>
      </a>
      <div className="user-dashboard-header-right">
        <span className="user-dashboard-avatar" aria-hidden="true">
          <i className="fa-solid fa-user"></i>
        </span>
        <div>
          <strong>आवेदक पोर्टल</strong>
          <small>मुख्यमंत्री एकल महिला स्वरोजगार योजना</small>
        </div>
      </div>
    </header>
  );
}
