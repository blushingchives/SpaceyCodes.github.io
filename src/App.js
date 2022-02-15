import "./App.css";
import About from "./About";
import Projects from "./Projects";
import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import $ from 'jquery'
function App() {
  function changeSelectedOption(e) {
    document.getElementById('home').classList.remove("selectedItem");
    document.getElementById('about').classList.remove("selectedItem");
    document.getElementById('project').classList.remove("selectedItem");
    e.target.classList.add("selectedItem");
  }
  function changeSelectedOptionHome(e) {
    document.getElementById('home').classList.remove("selectedItem");
    document.getElementById('about').classList.remove("selectedItem");
    document.getElementById('project').classList.remove("selectedItem");
    document.getElementById('home').classList.add("selectedItem");
  }
  return (
    <div className="App">
      <div className="topbar">
        <span className="name">
          <Link to="/" onClick={changeSelectedOptionHome}>Lee Wen Kang</Link>
        </span>
        <span className="menu">
          <Link to="/" className="menuItem namedItem selectedItem" onClick={changeSelectedOption} id='home'>Home</Link>
          <Link to="/about" className="menuItem namedItem" onClick={changeSelectedOption} id='about'>About</Link>
          <Link to='/projects' className="menuItem namedItem" onClick={changeSelectedOption} id='project'>Project</Link>
          <a href="https://github.com/SpaceyCodes" target={"_blank"} className="menuItem menuItemImage">
            <img className="menuImage" src="GitHub.png"></img>
          </a>
          <a href="https://www.linkedin.com/in/leewenkang/" target={"_blank"} className="menuItem menuItemImage">
            <img className="menuImage" src="LinkedIn2.png"></img>
          </a>
        </span>
      </div>
      <div className="topbarPlaceHolder">
        <span className="name">
          <Link to="/" onClick={changeSelectedOptionHome}>Lee Wen Kang</Link>
        </span>
        <span className="menu">
          <Link to="/" className="menuItem namedItem selectedItem" onClick={changeSelectedOption} id='home'>Home</Link>
          <Link to="/about" className="menuItem namedItem" onClick={changeSelectedOption} id='about'>About</Link>
          <Link to='/projects' className="menuItem namedItem" onClick={changeSelectedOption} id='project'>Project</Link>
          <a href="https://github.com/SpaceyCodes" target={"_blank"} className="menuItem menuItemImage">
            <img className="menuImage" src="GitHub.png"></img>
          </a>
          <a href="https://www.linkedin.com/in/leewenkang/" target={"_blank"} className="menuItem menuItemImage">
            <img className="menuImage" src="LinkedIn2.png"></img>
          </a>
        </span>
      </div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
      </Routes>
    </div>

  );
}
function Home() {
  return <h2>Home</h2>;
}
export default App;
