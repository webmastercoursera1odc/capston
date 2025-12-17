import React from "react";
import "./Projects.css";

const projects = [
  { id: 1, title: "Projet 1", description: "Description du projet 1" },
  { id: 2, title: "Projet 2", description: "Description du projet 2" },
  { id: 3, title: "Projet 3", description: "Description du projet 3" },
  { id: 4, title: "Projet 4", description: "Description du projet 4" },
];

export default function Projects() {
  return (
    <section id="projects" className="projects">
      <h2>Mes Projets</h2>

      <div className="grid">
        {projects.map((p) => (
          <div className="card" key={p.id}>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
