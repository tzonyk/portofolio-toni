import { useState, useEffect, useMemo } from "react";
import Navbar from "../components/Navbar";
import ProjectCard from "../components/ProjectCard";
import "../index.css";

import fotoProject1 from "../assets/project1.png";
import fotoProject2 from "../assets/project2.png";
import fotoProject3 from "../assets/project3.png";
import fotoProject4 from "../assets/project4.png";

function Project() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);

  const [nama, setNama] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [kategori, setKategori] = useState("");
  const [gambar, setGambar] = useState("");
  const [daftarProject, setDaftarProject] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  const projectDefault = [
    {
      id: 1,
      nama: "Infografis - Lawan & Cegah Bullying",
      deskripsi: "Desain edukasi infografis interaktif mengenai bahaya, dampak psikologis, serta data statistik tindakan bullying di lingkungan sekolah untuk membangun awareness bersama.",
      gambar: fotoProject1,
      kategori: "Graphic Design",
    },
    {
      id: 2,
      nama: "Poster Edukasi Digital",
      deskripsi: "Media publikasi visual kreatif yang dirancang untuk menyampaikan pesan sosial dan informasi penting secara cepat, estetik, dan mudah dipahami melalui platform digital.",
      gambar: fotoProject2,
      kategori: "Graphic Design",
    },
    {
      id: 3,
      nama: "Interactive 2D Game",
      deskripsi: "Pengembangan game dua dimensi dengan fokus pada mekanisme gameplay yang responsif, aset visual yang unik, serta alur cerita interaktif yang menghibur pemain.",
      gambar: fotoProject3,
      kategori: "Game Development",
    },
    {
      id: 4,
      nama: "Responsive Web Application",
      deskripsi: "Pembuatan website modern yang informatif, interaktif, dan optimal diakses dari berbagai perangkat (mobile maupun desktop) menggunakan standar teknologi web terbaru.",
      gambar: fotoProject4,
      kategori: "Website Development",
    },
  ];

  useEffect(() => {
    const data = localStorage.getItem("projects");
    if (data) {
      setDaftarProject(JSON.parse(data));
    } else {
      setDaftarProject(projectDefault);
    }
  }, []);

  useEffect(() => {
    if (daftarProject.length > 0) {
      localStorage.setItem("projects", JSON.stringify(daftarProject));
    }
  }, [daftarProject]);

  const handleGambarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setGambar(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!nama || !deskripsi || !kategori) {
      setShowWarning(true);
      return;
    }

    setShowWarning(false);

    if (editId) {
      const updated = daftarProject.map((item) =>
        item.id === editId
          ? { ...item, nama, deskripsi, kategori, gambar: gambar || item.gambar }
          : item
      );
      setDaftarProject(updated);
      setEditId(null);
    } else {
      const newData = {
        id: Date.now(),
        nama,
        deskripsi,
        kategori,
        gambar: gambar || fotoProject1,
      };
      setDaftarProject([...daftarProject, newData]);
    }

    setNama("");
    setDeskripsi("");
    setKategori("");
    setGambar("");
  };

  const handleEdit = (item, e) => {
    e.stopPropagation();
    setNama(item.nama);
    setDeskripsi(item.deskripsi);
    setKategori(item.kategori);
    setGambar(item.gambar);
    setEditId(item.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id, e) => {
    e.stopPropagation();
    const filtered = daftarProject.filter((item) => item.id !== id);
    setDaftarProject(filtered);
    if (filtered.length === 0) {
      localStorage.removeItem("projects");
    }
  };

  const kategoriList = [
    "All",
    "Graphic Design",
    "Game Development",
    "Website Development",
  ];

  const filteredProjects = useMemo(() => {
    return daftarProject.filter((project) => {
      const matchesSearch = project.nama
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        project.kategori === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory, daftarProject]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="project-container">
      <Navbar />

      <header className="project-header">
        <h1 className="project-title">My Creative Projects</h1>
        <p className="project-subtitle">
          Kumpulan karya dan project yang telah saya kembangkan
        </p>
      </header>

      <div style={{
        maxWidth: "600px",
        margin: "0 auto 40px auto",
        backgroundColor: "#1a1a1a",
        padding: "25px",
        borderRadius: "12px",
        border: "1px solid rgba(255, 255, 255, 0.1)"
      }}>
        <h3 style={{ color: "#fff", marginTop: 0, marginBottom: "15px", fontSize: "1.3rem" }}>
          {editId ? "Edit Project" : "Tambah Project Baru"}
        </h3>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <input
            type="text"
            placeholder="Nama Project"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            className="exp-input"
            style={{ width: "100%", boxSizing: "border-box" }}
          />

          <select
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className="exp-select"
            style={{ width: "100%", boxSizing: "border-box" }}
          >
            <option value="">Pilih Kategori</option>
            <option>Graphic Design</option>
            <option>Game Development</option>
            <option>Website Development</option>
          </select>

          <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
            <label htmlFor="project-image" className="exp-input" style={{
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              color: gambar ? "#fff" : "#9ca3af"
            }}>
              <span>{gambar ? "✓ Gambar Berhasil Dipilih" : "Pilih Gambar Mockup Proyek"}</span>
            </label>
            <input
              id="project-image"
              type="file"
              accept="image/*"
              onChange={handleGambarChange}
              style={{ display: "none" }}
            />
          </div>

          <textarea
            placeholder="Deskripsi detail tentang project kamu..."
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            className="exp-textarea"
            style={{ width: "100%", boxSizing: "border-box", minHeight: "100px" }}
          />

          {showWarning && (
            <div style={{ color: "#ff4a4a", fontSize: "0.9rem" }}>
              ⚠️ Mohon isi nama, kategori, dan deskripsi proyek!
            </div>
          )}

          <button type="submit" className="exp-submit-btn" style={{ cursor: "pointer" }}>
            {editId ? "Update Project" : "Simpan Project"}
          </button>
        </form>
      </div>

      <div className="project-filter-section">
        <input
          type="text"
          placeholder="Cari project... 🔍"
          value={searchTerm}
          onChange={handleSearchChange}
          className="project-search-input"
        />

        <div className="project-tabs">
          {kategoriList.map((kategori, index) => (
            <button
              key={index}
              onClick={() => handleCategorySelect(kategori)}
              className={`project-tab-btn ${
                selectedCategory === kategori ? "active-tab" : ""
              }`}
            >
              {kategori}
            </button>
          ))}
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="project-empty-state">
          <p>Project tidak ditemukan. Coba cari kata kunci lain!</p>
        </div>
      ) : (
        <div className="project-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} style={{ position: "relative" }}>
              <ProjectCard
                nama={project.nama}
                deskripsi={project.deskripsi}
                gambar={project.gambar}
                kategori={project.kategori}
                onViewProject={() => setSelectedProject(project)}
              />
              <div style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                display: "flex",
                gap: "8px",
                zIndex: 50
              }}>
                <button
                  onClick={(e) => handleEdit(project, e)}
                  style={{
                    backgroundColor: "#ffc107",
                    color: "#000",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 14px",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                    fontWeight: "700",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                    transition: "transform 0.1s"
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={(e) => handleDelete(project.id, e)}
                  style={{
                    backgroundColor: "#dc3545",
                    color: "#fff",
                    border: "none",
                    borderRadius: "6px",
                    padding: "6px 14px",
                    fontSize: "0.8rem",
                    cursor: "pointer",
                    fontWeight: "700",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                    transition: "transform 0.1s"
                  }}
                >
                  Hapus
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedProject && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedProject(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.85)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
            padding: "20px"
          }}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "#1a1a1a",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "900px",
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              position: "relative",
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              boxShadow: "0 20px 40px rgba(0,0,0,0.5)"
            }}
          >
            <button
              className="close-btn"
              onClick={() => setSelectedProject(null)}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "#ff2a2a",
                color: "#fff",
                border: "none",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                fontSize: "14px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
                transition: "background 0.2s"
              }}
            >
              ✕
            </button>

            <div style={{ flex: "1.2", minWidth: "300px", maxHeight: "450px", overflow: "hidden", display: "flex", alignItems: "center", backgroundColor: "#000" }}>
              <img
                src={selectedProject.gambar}
                alt={selectedProject.nama}
                className="modal-image"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  display: "block"
                }}
              />
            </div>

            <div style={{ flex: "1", minWidth: "300px", padding: "40px 30px", display: "flex", flexDirection: "column", justifyContent: "center", boxSizing: "border-box" }}>
              <span style={{ 
                alignSelf: "flex-start", 
                backgroundColor: "rgba(255, 255, 255, 0.1)", 
                color: "#fff", 
                padding: "6px 12px", 
                borderRadius: "20px", 
                fontSize: "0.85rem", 
                fontWeight: "500",
                marginBottom: "15px",
                border: "1px solid rgba(255, 255, 255, 0.15)"
              }}>
                {selectedProject.kategori}
              </span>
              
              <h2 style={{ margin: "0 0 15px 0", fontSize: "1.8rem", fontWeight: "700", color: "#fff", lineHeight: "1.3" }}>
                {selectedProject.nama}
              </h2>

              <p style={{ margin: 0, color: "rgba(255, 255, 255, 0.7)", lineHeight: "1.6", fontSize: "1rem" }}>
                {selectedProject.deskripsi}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Project;