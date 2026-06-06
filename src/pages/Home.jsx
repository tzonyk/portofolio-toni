import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import "../index.css";

function Home() {
  const roles = ["Web Developer", "Graphic Designer", "Game Developer"];
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    const handleTyping = () => {
      const fullText = roles[currentRoleIndex];
      
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTypingSpeed(2000); 
          setIsDeleting(true);
        } else {
          setTypingSpeed(100);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === "") {
          setIsDeleting(false);
          setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(500);
        } else {
          setTypingSpeed(50);
        }
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentRoleIndex, typingSpeed]);

  const skills = [
    { name: "Web Dev", desc: "React, Vite, Tailwind CSS & Modern UI Architectures", icon: "🌐" },
    { name: "Graphic Design", desc: "Branding, UI/UX Design, & Immersive Visual Assets", icon: "🎨" },
    { name: "Game Dev", desc: "2D Mechanics, Interactive Gameplay & Dynamic Flow", icon: "🎮" }
  ];

  const stats = [
    { value: "12+", label: "Projects Completed" },
    { value: "3+", label: "Core Expertise Fields" },
    { value: "100%", label: "Creative Passion" }
  ];

  return (
    <>
      <Navbar />

      <div className="home-container" style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px 20px",
        overflowX: "hidden"
      }}>
        
        <section className="hero-section" style={{
          textAlign: "center",
          maxWidth: "900px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "24px"
        }}>
          
          <div className="hero-badge" style={{
            animation: "pulse 2s infinite",
            boxShadow: "0 0 15px rgba(255,255,255,0.1)"
          }}>
            🚀 Available for Freelance & Collaboration
          </div>

          <h1 className="hero-title" style={{ fontSize: "3.5rem", lineHeight: "1.2", margin: 0 }}>
            Hi, I'm <span className="hero-gradient-text">Toni Kurniawan</span>
            <br />
            <span style={{ 
              fontSize: "2.5rem", 
              color: "#fff", 
              fontWeight: "500",
              borderRight: "3px solid #ffc107",
              paddingRight: "5px",
              whiteSpace: "nowrap"
            }}>
              {currentText}
            </span>
          </h1>

          <p className="hero-subtitle" style={{ 
            maxWidth: "600px", 
            fontSize: "1.15rem", 
            color: "rgba(255,255,255,0.7)",
            lineHeight: "1.6",
            margin: 0
          }}>
            Building interactive and aesthetic digital ecosystems through clean lines of code and precise visual creations. Highly focused on crafting responsive user experiences.
          </p>

          <div className="hero-cta-group" style={{ display: "flex", gap: "15px", marginTop: "10px" }}>
            <a href="/project" className="hero-btn-primary" style={{ padding: "12px 28px", borderRadius: "30px", fontWeight: "600" }}>
              Explore Projects ➔
            </a>
            <a href="/experience" className="hero-btn-secondary" style={{ padding: "12px 28px", borderRadius: "30px", fontWeight: "600" }}>
              View Journey
            </a>
          </div>

        </section>

        <div style={{
          display: "flex",
          justifyContent: "center",
          gap: "40px",
          flexWrap: "wrap",
          margin: "60px 0 40px 0",
          width: "100%",
          maxWidth: "800px",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          padding: "30px 0"
        }}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{ textAlign: "center", minWidth: "150px" }}>
              <h2 style={{ fontSize: "2.5rem", color: "#ffc107", margin: 0, fontWeight: "800" }}>{stat.value}</h2>
              <p style={{ color: "rgba(255,255,255,0.6)", margin: "5px 0 0 0", fontSize: "0.9rem" }}>{stat.label}</p>
            </div>
          ))}
        </div>

        <div style={{
          width: "100%",
          maxWidth: "950px",
          marginTop: "20px"
        }}>
          <h3 style={{ textTransform: "uppercase", letterSpacing: "2px", color: "rgba(255,255,255,0.4)", fontSize: "0.85rem", textAlign: "center", marginBottom: "30px" }}>
            What I Absolute Do Best
          </h3>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "20px",
            width: "100%"
          }}>
            {skills.map((skill, idx) => (
              <div key={idx} style={{
                backgroundColor: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.06)",
                borderRadius: "16px",
                padding: "30px",
                transition: "transform 0.3s, border-color 0.3s",
                cursor: "default",
                boxSizing: "border-box"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.borderColor = "rgba(255, 193, 7, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.06)";
              }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "15px" }}>{skill.icon}</div>
                <h4 style={{ color: "#fff", margin: "0 0 10px 0", fontSize: "1.2rem", fontWeight: "600" }}>{skill.name}</h4>
                <p style={{ color: "rgba(255, 255, 255, 0.6)", margin: 0, fontSize: "0.95rem", lineHeight: "1.5" }}>{skill.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
}

export default Home;