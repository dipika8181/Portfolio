import React from "react";
import "../App.css";

const Projects = () => {
  return (
    <div className="container">
      <h1>My Projects</h1>

      {/* 🏋️‍♀️ Gym Management System */}
      <div className="project-card">
        <h2>🏋️‍♀️ Gym Management System (MERN)</h2>
        <p>
          A full-featured web app to manage gym members, trainers, and admins.
          Includes workout & diet plans, attendance, progress tracking, and membership management.
        </p>
        <ul>
          <li>Frontend: React.js + CSS</li>
          <li>Backend: Node.js, Express.js</li>
          <li>Database: MongoDB</li>
        </ul>
        <a
          href="https://github.com/yourusername/gym-management-system"
          target="_blank"
          rel="noreferrer"
        >
          🔗 View on GitHub
        </a>
      </div>

      {/* 🛍️ E-Commerce Website */}
      <div className="project-card">
        <h2>🛍️ E-Commerce Website (MERN)</h2>
        <p>
          A complete online shopping platform where users can browse products,
          add items to the cart, place orders, and make payments. 
          Admins can manage products, view orders, and update inventory.
        </p>
        <ul>
          <li>Frontend: React.js + Context API</li>
          <li>Backend: Node.js, Express.js</li>
          <li>Database: MongoDB (Mongoose)</li>
          <li>Features: Authentication, Add to Cart, Checkout, Order Tracking</li>
        </ul>
        <a
          href="https://github.com/yourusername/ecommerce-mern"
          target="_blank"
          rel="noreferrer"
        >
          🔗 View on GitHub
        </a>
        <a
          href="https://your-ecommerce-demo.vercel.app"
          target="_blank"
          rel="noreferrer"
          style={{ marginLeft: "10px" }}
        >
          🌐 Live Demo
        </a>
      </div>

      {/* 💼 Portfolio Website */}
      <div className="project-card">
        <h2>💼 Portfolio Website (React)</h2>
        <p>
          My personal portfolio website showcasing my skills, projects, and contact details.
          Built using React and responsive design for all devices.
        </p>
        <ul>
          <li>Frontend: React.js</li>
          <li>Styling: CSS / Tailwind</li>
        </ul>
        <a
          href="https://your-portfolio-link.vercel.app"
          target="_blank"
          rel="noreferrer"
        >
          🔗 Live Demo
        </a>
      </div>
    </div>
  );
};

export default Projects;
