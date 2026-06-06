import Navbar from "../components/Navbar";
import profilePhoto from "../assets/profile.jpg";

function About() {
  return (
    <>
      <Navbar />

      <div className="project-container">
        <div className="project-header">
          <h1 className="exp-title">About Me</h1>
          <p className="project-subtitle">
            Get to know the creator behind this portfolio
          </p>
        </div>

        <div className="exp-timeline">
          {/* Main Profile Card */}
          <div className="exp-card">
            <div
              style={{
                display: "flex",
                gap: "30px",
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <img
                src={profilePhoto}
                alt="Toni Kurniawan"
                style={{
                  width: "180px",
                  height: "180px",
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "4px solid #e50914",
                }}
              />

              <div style={{ flex: 1, minWidth: "250px" }}>
                <div className="exp-card-header">
                  <div className="exp-meta">
                    <span className="exp-badge-jenis">
                      Creative Developer
                    </span>
                    <span className="exp-time">
                      Active Creator
                    </span>
                  </div>
                </div>

                <div className="exp-card-body">
                  <h3>Hi, I'm Toni Kurniawan</h3>

                  <p style={{ marginBottom: "25px", lineHeight: "1.6" }}>
                    I am a student from <strong>SMK N 1 Purbalingga</strong> and a passionate creative developer 
                    focused on building modern websites, designing visual content, and creating digital projects. 
                    Through this portfolio, I showcase my work in website development, graphic design, and game development.
                  </p>

                  <h3 style={{ fontSize: "18px" }}>
                    Skills & Interests
                  </h3>

                  <p
                    style={{
                      color: "rgba(255,255,255,.7)",
                      fontSize: "14px",
                      lineHeight: "1.8",
                      marginTop: "10px",
                      marginBottom: 0
                    }}
                  >
                    • Website Development (React, Vite, HTML, CSS, JavaScript)
                    <br />
                    • Graphic Design & Visual Content Creation
                    <br />
                    • Game Development & Interactive Projects
                    <br />
                    • Modern UI Design & Creative Problem Solving
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Formal Collaboration Card */}
          <div
            className="exp-card"
            style={{ 
              borderLeftColor: "#3b82f6",
              backgroundColor: "rgba(255, 255, 255, 0.02)"
            }}
          >
            <div className="exp-card-body" style={{ padding: "15px 10px" }}>
              <h3 style={{ marginTop: 0, fontSize: "20px", color: "#fff", letterSpacing: "0.5px" }}>
                💼 Business Inquiry & Collaboration
              </h3>
              
              <p style={{ color: "rgba(255,255,255,0.7)", marginBottom: "25px", lineHeight: "1.6", fontSize: "0.95rem" }}>
                Thank you for your interest. If you would like to discuss professional projects, freelance opportunities, or academic collaborations, please click the button below to initiate a formal discussion via direct message.
              </p>

              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "15px", 
                flexWrap: "wrap",
                borderTop: "1px solid rgba(255,255,255,0.08)",
                paddingTop: "20px"
              }}>
                <a
                  href="https://www.instagram.com/tonkurn"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "10px",
                    backgroundColor: "transparent",
                    color: "#fff",
                    textDecoration: "none",
                    padding: "10px 24px",
                    borderRadius: "6px",
                    fontWeight: "600",
                    fontSize: "0.9rem",
                    border: "1px solid rgba(255,255,255,0.2)",
                    transition: "all 0.2s ease",
                    cursor: "pointer"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)";
                    e.currentTarget.style.borderColor = "#3b82f6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "transparent";
                    e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)";
                  }}
                >
                  <span>Connect via Instagram</span>
                </a>
                
                <span style={{ fontSize: "0.85rem", color: "rgba(255,255,255,0.4)" }}>
                  Typical response time: Within 24 hours
                </span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}

export default About;