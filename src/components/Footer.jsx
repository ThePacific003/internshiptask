import React from "react";

export default function Footer() {
  return (
    <footer
      style={{
        background: "#f5f5f5",
        padding: "15px 0",
        textAlign: "center",
        bottom:0,
        position:"fixed",
        width:"100%",
        borderTop: "1px solid #ddd"
      }}
      className="relative"
    >
      <p style={{ margin: 0 }}>© {new Date().getFullYear()} My intern practice. All rights reserved.</p>
    </footer>
  );
}
