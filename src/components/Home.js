import React from "react";
import "../App.css";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home">
      <h1>Hi, I'm <span>Dipika Solanki</span></h1>
      <h2>MERN Stack Developer</h2>
      <p>I build web apps using MongoDB, Express, React, and Node.js.</p>
      <div className="buttons">
  <Link to="projects"><button>View My Work</button> </Link>
      </div>
    </div>
  );
};

export default Home;
