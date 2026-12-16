
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"],
  ];

  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "25px 8%",
      borderBottom: "1px solid #252a26",
      background: "#0b0d0c",
      color: "white"
    }}>
      <h2 style={{ color: "#b7f397" }}>U.</h2>

      <div style={{
        display: "flex",
        gap: "25px",
        flexWrap: "wrap"
      }}>
        {links.map(([name, href]) => (
          <a key={name} href={href} style={{
            color: "#ddd",
            textDecoration: "none",
            fontSize: "14px"
          }}>
            {name}
          </a>
        ))}
      </div>

      <a href="mailto:YOUR_EMAIL@gmail.com" style={{
        color: "#b7f397",
        textDecoration: "none"
      }}>
        Let's talk ↗
      </a>
    </nav>
  );
}
