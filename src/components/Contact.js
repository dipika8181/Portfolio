import React from "react";
import "../App.css";

const Contact = () => {
  return (
    <div className="contact">
      <h2>Contact Me</h2>

      <p>
        📧 Email:{" "}
        <a
          href="mailto:dipikasolanki216@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          dipikasolanki216@gmail.com
        </a>
      </p>

      <p>
        💼 LinkedIn:{" "}
        <a
          href="https://www.linkedin.com/in/dipika-solanki-575a55344/"
          target="_blank"
          rel="noreferrer"
        >
          linkedin.com/in/dipikasolanki
        </a>
      </p>

      <p>
        💻 GitHub:{" "}
        <a
          href="https://github.com/dipika8181"
          target="_blank"
          rel="noreferrer"
        >
          github.com/dipikasolanki
        </a>
      </p>
    </div>
  );
};

export default Contact;
