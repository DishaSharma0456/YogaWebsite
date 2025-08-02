import React from "react";
import trainer2 from "../images/trainer.png";
function trainer() {
  return (
    <section className="trainer">
      <div className="container">
        <div className="row">
          <div className="img_trainer">
            <img src={trainer2} />
          </div>
          <p className="trainer_text">
            We are dedicated to helping you on your yoga journey. Whether you're
            a beginner or an experienced yogi, we're here to support and inspire
            you. If you have any questions, feedback, or concerns, please feel
            free to reach out. Let's embark on this transformative journey
            together!
          </p>
          <h3 className="heading3">TRAINER DEVANDRA</h3>
        </div>
      </div>
    </section>
  );
}
export default trainer;
