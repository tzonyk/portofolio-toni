import { useState, useEffect } from "react";
import ExperienceCard from "../components/ExperienceCard";
import Navbar from "../components/Navbar";
import "../index.css";

import fotoFls3n from "../assets/fotoFls3n.jpeg";
import fotoBindam from "../assets/fotoBindam.jpeg";

function Experience() {
  const [judul, setJudul] = useState("");
  const [jenis, setJenis] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [tahun, setTahun] = useState("");
  const [dataExp, setDataExp] = useState([]);
  const [editId, setEditId] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  const fotoKegiatanSaya = [
    {
      id: 1,
      src: fotoFls3n,
      alt: "Dokumentasi Menjadi bagian properti fls3n",
      keterangan: "Ikut berpartisipasi dalam pembuatan film fls3n."
    },
    {
      id: 2,
      src: fotoBindam,
      alt: "Dokumentasi menjadi Bina Damping",
      keterangan: "Menjadi bina damping dalam mpls tahun 2025."
    },
  ];

  useEffect(() => {
    const data = localStorage.getItem("experience");
    if (data) {
      setDataExp(JSON.parse(data));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("experience", JSON.stringify(dataExp));
  }, [dataExp]);

  const handleTahunChange = (e) => {
    const value = e.target.value;
    const regex = /^[0-9\s-]*$/;
    if (regex.test(value)) {
      setTahun(value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!judul || !jenis || !deskripsi || !tahun) {
      setShowWarning(true);
      return;
    }

    setShowWarning(false);

    if (editId) {
      const updated = dataExp.map((item) =>
        item.id === editId
          ? { ...item, judul, jenis, deskripsi, tahun }
          : item
      );
      setDataExp(updated);
      setEditId(null);
    } else {
      const newData = {
        id: Date.now(),
        judul,
        jenis,
        deskripsi,
        tahun,
      };
      setDataExp([...dataExp, newData]);
    }

    setJudul("");
    setJenis("");
    setDeskripsi("");
    setTahun("");
  };

  const handleDelete = (id) => {
    const filtered = dataExp.filter((item) => item.id !== id);
    setDataExp(filtered);
  };

  const handleEdit = (item) => {
    setJudul(item.judul);
    setJenis(item.jenis);
    setDeskripsi(item.deskripsi);
    setTahun(item.tahun);
    setEditId(item.id);
  };

  return (
    <>
      <Navbar />
      
      <div className="project-container">
        <div className="project-header">
          <h2 className="exp-title">Professional Experience</h2>
          <p className="project-subtitle">Kelola dan tampilkan riwayat perjalanan karir serta kompetensi Anda</p>
        </div>

        <div style={{ 
          display: "flex", 
          gap: "30px", 
          alignItems: "flex-start",
          flexWrap: "wrap",
          marginTop: "20px"
        }}>
          
          <div style={{ flex: "1", minWidth: "320px" }}>
            <div className="exp-form-wrapper" style={{ marginBottom: "0" }}>
              <form onSubmit={handleSubmit} className="exp-form">
                <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                  <input
                    type="text"
                    placeholder="Judul Kegiatan (Contoh: Web Developer)"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    className="exp-input"
                  />

                  <select
                    value={jenis}
                    onChange={(e) => setJenis(e.target.value)}
                    className="exp-select"
                  >
                    <option value="">Pilih Jenis</option>
                    <option>PKL</option>
                    <option>Freelance</option>
                    <option>Lomba</option>
                    <option>Ekstrakurikuler</option>
                  </select>

                  <input
                    type="text"
                    placeholder="Tahun (Contoh: 2025 - 2026)"
                    value={tahun}
                    onChange={handleTahunChange}
                    className="exp-input"
                    inputMode="numeric"
                  />
                </div>

                <textarea
                  placeholder="Deskripsi pencapaian atau tugas Anda di kegiatan ini..."
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  className="exp-textarea"
                  style={{ marginTop: "15px" }}
                />

                {showWarning && (
                  <div className="warning" style={{ marginTop: "15px", marginBottom: "5px" }}>
                    ⚠️ Form belum lengkap! Silakan isi semua bidang di atas.
                  </div>
                )}

                <button type="submit" className="exp-submit-btn" style={{ marginTop: "10px" }}>
                  {editId ? "Update Experience" : "Tambah Experience"}
                </button>
              </form>
            </div>
          </div>

          <div style={{ flex: "1.5", minWidth: "350px" }}>
            <div className="exp-timeline" style={{ padding: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
              {dataExp.length === 0 ? (
                <div className="exp-card" style={{ borderLeftColor: "rgba(255,255,255,0.2)", textAlign: "center" }}>
                  <p className="exp-empty" style={{ margin: "10px 0" }}>Belum ada riwayat pengalaman. Silakan tambahkan lewat form di sebelah kiri.</p>
                </div>
              ) : (
                dataExp.map((item) => (
                  <ExperienceCard
                    key={item.id}
                    data={item}
                    onDelete={handleDelete}
                    onEdit={handleEdit}
                  />
                ))
              )}
            </div>
          </div>

        </div>

        <div style={{ marginTop: "60px", marginBottom: "40px" }}>
          <h3 style={{ fontSize: "1.8rem", marginBottom: "10px", color: "#fff" }}>Dokumentasi Kegiatan</h3>
          <p style={{ color: "rgba(255, 255, 255, 0.6)", marginBottom: "25px" }}>Beberapa potret keseruan dan bukti fisik dari pengalaman yang pernah saya ikuti.</p>
          
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", 
            gap: "20px" 
          }}>
            {fotoKegiatanSaya.map((foto) => (
              <div key={foto.id} className="exp-card" style={{ padding: "0", overflow: "hidden", borderRadius: "12px" }}>
                <div style={{ width: "100%", height: "200px" }}>
                  <img 
                    src={foto.src} 
                    alt={foto.alt} 
                    style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                  />
                </div>
                <div style={{ padding: "15px" }}>
                  <p style={{ margin: 0, fontSize: "1rem", fontWeight: "500", color: "#fff" }}>{foto.keterangan}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}

export default Experience;