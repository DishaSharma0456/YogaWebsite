import React from "react";
import VectorSmartObject from "../images/Vector Smart Object.png";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
function price() {
  return (
    <section className="price">
      <div className="container">
        <div className="row">
          <h1 className="heading2">Pricing</h1>
          <p className="text2">
            At YOGA BLISS, we believe in making the benefits of yoga accessible
            to all.
            <br /> Our pricing is designed to offer flexibility and
            affordability while maintaining
            <br /> the quality of instruction and the serenity of our studio.
          </p>
        </div>
        <div className="row">
          <div className="col-md-4 col-sm-12">
            <div className="newbie">
              <div className="new_text">
                NEWBIE CLASS
                <br />
                $100.00
              </div>
              <div className="vector_img">
                <img src={VectorSmartObject} />
              </div>
              <div className="newbie_text">
                Are you new to yoga? This <br />
                is for you.
              </div>
              <div className="new_button">
                <button>
                  <Link to="/register" className="nav-link active">
                    Register Now
                  </Link>
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-sm-12">
            <div className="newbie">
              <div className="new_text">
                ADVANCED CLASS
                <br />
                $150.00
              </div>
              <div className="vector_img">
                <img src={VectorSmartObject} />
              </div>
              <div className="newbie_text">
                If you've already embraced the basics, this class is for you.
              </div>
              <div className="new_button">
                <button>
                  <Link to="/register" className="nav-link active">
                    Register Now
                  </Link>
                </button>
              </div>
            </div>
          </div>
          <div className="col-md-4 col-sm-12">
            <div className="expert">
              <div className="new_text">
                EXPERT CLASS
                <br />
                $250.00
              </div>
              <div className="vector_img">
                <img src={VectorSmartObject} />
              </div>
              <div className="newbie_text">
                For our advanced yogis, our expert class is for you
              </div>
              <div className="new_button">
                <button>
                  <Link to="/register" className="nav-link active">
                    Register Now
                  </Link>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export default price;
