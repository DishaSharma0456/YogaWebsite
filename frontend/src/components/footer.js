import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import SocialMedia from "../images/Social Media.png";
function footer() {
  return (
    <section className="footer">
      <div className="container">
        <div className="row">
          <div className="col-md-4 col-sm-12">
            <ul className="list1">
              <li className="fir">Yoga Bliss</li>
              <li className="sec">
                YOGA BLISS, a place where mindfulness and wellness meet. We're
                dedicated to helping you find balance, strength, and peace
                through the practice of yoga.{" "}
              </li>
            </ul>
          </div>
          <div className="col-md-3 col-sm-12">
            <ul className="list2">
              <li className="list_head">About</li>
              <li className="list_second">History</li>
              <li className="list_data">Our Team</li>
              <li className="list_data">Brand Guidlines</li>
              <li className="list_data">Terms & Conditions</li>
              <li className="list_data">Privacy Policy</li>
            </ul>
          </div>
          <div className="col-md-2 col-sm-12">
            <ul className="list2">
              <li className="list_head">Services</li>
              <li className="list_second">How To Order</li>
              <li className="list_data">Our Product</li>
              <li className="list_data">Order Status</li>
              <li className="list_data">Promo</li>
              <li className="list_data">Payment Method</li>
            </ul>
          </div>
          <div className="col-md-3 col-sm-12">
            <table>
              <tr>
                <td>
                  <img src={SocialMedia} className="footer_img" />
                </td>
                <td>
                  <ul className="list2">
                    <li className="list_head">Follow</li>
                    <li className="facebook"><Link to="https://www.facebook.com/">Facebook</Link></li>
                    <li className="twitter">Twitter</li>
                    <li className="insta">Instagram</li>
                    <li className="insta">Whatsapp</li>
                  </ul>
                </td>
              </tr>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
export default footer;
