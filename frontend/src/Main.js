import React from "react";
import Header from "./components/Header";
import Choose_class from "./components/choose_class";
import Stat from "./components/stat";
import Instructor from "./components/instructor";
import Exp from "./components/exp";
import Price from "./components/price";
import Trainer from "./components/trainer";
import Update from "./components/update";
import Footer from "./components/footer";
function Main() {
  return (
    <div className="container1">
      <div>
        <Header />
      </div>

      <div>
        <Choose_class />
      </div>

      <div>
        <Stat />
      </div>

      <div>
        <Instructor />
      </div>

      <div>
        <Exp />
      </div>

      <div>
        <Price />
      </div>

      <div>
        <Trainer />
      </div>

      <div>
        <Update />
      </div>

      <div>
        <Footer />
      </div>
    </div>
  );
}
export default Main;
