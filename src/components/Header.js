import React from "react";
import "./Header.css";

export default function Header({ isVisible }) {
  return (
    <header className={`header ${isVisible ? "visible" : "hidden"}`}>
      <nav>
        <a href="#landing">Home</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>

        {/* Liens externes */}
        <a href="https://github.com" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noreferrer">
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
