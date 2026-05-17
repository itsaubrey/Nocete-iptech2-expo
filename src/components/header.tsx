import React from "react";

const Header = () => {
  return (
    <header
      style={{
        background: "linear-gradient(135deg, #1f2937, #111827)",
        color: "white",
        padding: "20px 30px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.2)"
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: "5px"
        }}
      >
        <h1
          style={{
            margin: 0,
            fontSize: "1.8rem",
            fontWeight: "600",
            letterSpacing: "0.5px"
          }}
        >
          📘 Things I Learned Today
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: "0.9rem",
            color: "#9ca3af"
          }}
        >
          Track your daily learning and growth
        </p>
      </div>
    </header>
  );
};

export default Header;