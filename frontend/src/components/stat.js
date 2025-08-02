import React from "react";
function stat(){
    return(
        <section className="stat">
        <div className="container">
          <div className="row">
            <div className="title-txt">
              <p className="h">OUR STATS</p>
              <p className="stat_text">
              At YOGA BLISS, we're proud to share some key statistics and achievements <br/>that reflect the excellence of our yoga studio.{" "}
              </p>
            </div>
          </div>
          <div className="row justify-content-center">
            <div className="col-md-4 col-sm-12">
              <div className="p-3 mb-3 circleOne">
                <h1 className="num">1,000</h1>
                <p className="lorem">
                  Students joined<br/>
                  already
                </p>
              </div>
            </div>
            <div className="col-md-4 col-sm-12">
              <div className="p-3 mb-3 circleOne">
                <h1 className="num">10</h1>
                <p className="lorem">
                Certified<br/> Instructors
                </p>
              </div>
            </div>
            <div className="col-md-4 col-sm-12">
              <div className="p-3 mb-3 circleOne">
                <h1 className="num">7</h1>
                <p className="lorem">
                  Days regular <br/> classes
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
}
export default stat;