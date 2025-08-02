import React from "react";
import choose1 from "../images/choose1.png";
import choose2 from "../images/choose2.png";
import choose3 from "../images/choose3.png";
function choose_class() {
  return (
    <section className="choose_class">
      <div className="container-lg">
        <div className="row">
          <div className="title-txt">
            <p className="heading2">CHOOSE CLASS</p>
            <p className="text2">
              Welcome to the heart of our yoga community, where you can explore<br/>
              the diverse range of yoga classes we offer. Whether you're a
              beginner, intermediate,<br/>or advanced practitioner, we have a class
              that suits your needs and goals.
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-md-4 choose1">
            <img src={choose1} />
            <h1 className="new">NEWBIE CLASS</h1>
            <p className="des1">
              Start your yoga journey with our Newbie Yoga Class. Learn
              foundational poses, enhance flexibility, and build a strong yoga
              foundation in a supportive environment.
            </p>
          </div>
          <div className="col-md-4 choose2">
            <img src={choose2} />
            <h1 className="new">ADVANCE CLASS</h1>
            <p className="des1">
              Elevate your practice in our Advanced Yoga Class. Challenge your
              limits with intricate sequences, advanced postures, and deep
              breathing techniques.
            </p>
          </div>
          <div className="col-md-4 choose2">
            <img src={choose3} />
            <h1 className="new">EXPERT CLASS</h1>
            <p className="des1">
              For seasoned yogis seeking mastery, our Expert Yoga Class explores
              profound philosophies, advanced postures, and deep meditation
              practices.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
export default choose_class;
