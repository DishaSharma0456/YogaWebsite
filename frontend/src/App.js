import React from "react";
import "./style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.min.js";
import Register from "./components/register";
import Contact from "./components/contact";
import About from "./components/about";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Main from "./Main";

function App() {
  return (
     <Router>
        <Routes>
          <Route path="/" exact element={<Main />} />
          <Route path="/register" element={<Register />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Router>
  );
}
export default App;
