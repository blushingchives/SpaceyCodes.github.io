import "./App.css";
import About from "./About";
import Projects from "./Projects";
import React from "react";
import { Routes, Route } from "react-router-dom";
import TopNavBar from "./Components/TopNavBar";

function App() {
  document.title = "Wen Kang";

  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="projects" element={<Projects />} />
      </Routes>
    </div>

  );
}
function Home() {
  return (
    <div>
      <TopNavBar path="home"></TopNavBar>
      <h2>Home</h2>
    </div>
  );
}
export default App;
