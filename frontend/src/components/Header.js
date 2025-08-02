import React from "react";
import Logo from "../images/Logo.png";
import First from "../images/first.png";
import { BrowserRouter as Router, Switch, Route, Link } from "react-router-dom";
function Header() {
  return (
    <header className="header">
      <nav className="navbar navbar-expand-lg">
        <div className="container-fluid">
          <div className="logo navbar-brand">
            <img src={Logo} className="img-fluid" alt="Logo" />
          </div>
          <button
            className="navbar-toggler"
            type="button"
            data-toggle="collapse"
            data-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/" className="nav-link active" aria-current="page">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/about" className="nav-link active">
                  About Us
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-link active">
                  Register Now
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/contact" className="nav-link">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
      <div className="row justify-content-center main1">
        <div className="col-md-6 col-sm-12">
          <img src={First} className="first_img" />
        </div>
        <div className="col-md-6 col-sm-12 first_heading">
          <h1 className="heading">YOGA CLASS</h1>
          <p className="text">
          Welcome to YOGA BLISS, a place where mindfulness and wellness<br/> meet. We're dedicated to helping you find balance, strength, and peace <br/>through the practice of yoga.
          </p>
          <div className="button">
            <button><Link to="/register" className="nav-link active">
                  Join Now
                </Link></button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
