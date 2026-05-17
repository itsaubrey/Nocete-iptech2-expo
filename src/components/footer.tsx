import React from "react";

const Footer = () => {
  return (
    <footer
      style={{
        background: "#975b00",
        color: "#9ca3af",
        padding: "15px 30px",
        marginTop: "40px",
        borderTop: "1px solid #1f2937",
      }}
    >
      <div
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "10px",
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: "0.85rem",
          }}
        >
          © {new Date().getFullYear()} My Learning Journal
        </p>

        <p
          style={{
            margin: 0,
            fontSize: "0.8rem",
            color: "#6b7280",
          }}
        >
          Built with React
        </p>
      </div>
    </footer>
  );
};

export default Footer;