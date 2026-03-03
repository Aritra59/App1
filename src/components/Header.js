import React from "react";
import logo from "../logo.png";

function Header() {
  return (
    <header className="header">
      <div className="header-wrapper">
        <div className="header-inner">
          <div className="top-left">
            <div className="brand">
              <div className="logo-box">
                <img src={logo} alt="Nomad Tutor Apps" className="logo-img" />
              </div>
              <div className="brand-text">
                <span className="brand-name">Nomad</span>
                <span className="brand-name-sub">Tutor Apps</span>
              </div>
            </div>
          </div>

          <div className="top-center">
            <h1 className="header-center-title">RATIONAL NUMBERS</h1>
          </div>

          <div className="top-right">
            <div className="header-meta">
              <span>Standard VIII</span>
              <span>Math (NCERT)</span>
              <span>Chapter-01</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
