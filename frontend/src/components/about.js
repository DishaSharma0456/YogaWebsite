import React, { useState } from "react";
import woman from "../images/woman.webp";
import Logo from "../images/Logo.png";
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function About() {
  const [data,setData]=useState('');
  const getAbout=async()=>{
    const response=await axios.get('http://localhost:8000/aboutus');
    console.log(response.data.msg);
    setData(response.data.msg);
    // console.log(data);
  }
  return (
    <section className="exp">
    <nav className="navbar navbar-expand-lg bg-light">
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
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-sm-12">
            <img src={woman} className="new_img" />
          </div>
          <div className="col-md-6 col-sm-12">
            <h1 className="h2_text">
              About Us
            </h1>
            <p className="exp_text">
            Welcome to Yoga Bliss, your sanctuary for holistic health and well-being through the practice of yoga. We are dedicated to helping you achieve physical, mental, and spiritual harmony.
            </p>
            
            <p className="exp_text">
            
            {data}
            </p>
            <div className="button3">
              <button onClick={()=>{getAbout()}}>READ MORE</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default About;
