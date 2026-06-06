import React from "react";

function ProjectCard({
  nama,
  deskripsi,
  gambar,
  kategori,
  onViewProject,
}) {
  return (
    <div className="project-card">
      <div className="project-image-wrapper">
        <img
          src={gambar}
          alt={nama}
          className="project-image"
        />

        <span className="project-badge">
          {kategori}
        </span>
      </div>

      <div className="project-info">
        <h3>{nama}</h3>

        <p>{deskripsi}</p>

        <div className="project-card-footer">
          <button
            className="project-btn"
            onClick={onViewProject}
          >
            View Project
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;