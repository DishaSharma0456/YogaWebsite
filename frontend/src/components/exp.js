import React from "react";
import new_img from "../images/new_img.png";
function exp() {
  return (
    <section className="exp">
      <div className="container">
        <div className="row">
          <div className="col-md-6 col-sm-12">
            <img src={new_img} className="new_img" />
          </div>
          <div className="col-md-6 col-sm-12">
            <h1 className="h2_text">
              NEW
              <br />
              EXPERIENCE
            </h1>
            <p className="exp_text">
            At YOGA BLISS, we offer more than just yoga classes; we provide an enriching and transformative experience. Our studio is a sanctuary of wellness and self-discovery, where students of all levels can find balance, serenity, and community. Step into a world of mindfulness, tranquility, and personal growth.
            </p>
            {/* <div className="button3">
              <button>READ MORE</button>
            </div> */}
          </div>
        </div>
      </div>
    </section>
  );
}
export default exp;
