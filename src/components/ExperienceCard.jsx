import React from "react";

function ExperienceCard({ data, onDelete, onEdit }) {
  return (
    <div className="exp-card" style={{ wordBreak: "break-word", overflowWrap: "break-word" }}>
      <div className="exp-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", gap: "10px" }}>
        <div className="exp-meta" style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          <span className="exp-badge-jenis">{data.jenis}</span>
          <span className="exp-time">{data.tahun}</span>
        </div>
        <div className="exp-actions" style={{ display: "flex", gap: "8px", flexShrink: 0 }}>
          <button onClick={() => onEdit(data)} className="exp-btn-edit">
            Edit
          </button>
          <button onClick={() => onDelete(data.id)} className="exp-btn-delete">
            Hapus
          </button>
        </div>
      </div>
      <div className="exp-card-body" style={{ marginTop: "15px" }}>
        <h3 style={{ margin: "0 0 8px 0", fontSize: "1.3rem" }}>{data.judul}</h3>
        <p style={{ margin: "0 0 15px 0", color: "rgba(255, 255, 255, 0.8)", lineHeight: "1.5" }}>{data.deskripsi}</p>
        
        {data.foto && (
          <div style={{ width: "100%", maxHeight: "250px", borderRadius: "8px", overflow: "hidden", border: "1px solid rgba(255, 255, 255, 0.1)" }}>
            <img 
              src={data.foto} 
              alt={data.judul} 
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} 
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default ExperienceCard;