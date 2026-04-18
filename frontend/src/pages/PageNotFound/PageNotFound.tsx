import { Link } from "react-router-dom";

/** 404 page with link back to home. */
export default function PageNotFound() {
  return (
    <div style={{
      display: "flex", flexDirection: "column", alignItems: "center",
      justifyContent: "center", height: "100vh", gap: "1rem",
      fontFamily: "Inter, sans-serif",
    }}>
      <h1 style={{ fontSize: "6rem", fontWeight: 800, color: "#005ab4", margin: 0 }}>404</h1>
      <p style={{ fontSize: "1.2rem", color: "#666" }}>Page not found</p>
      <Link to="/" style={{
        padding: "0.75rem 2rem", background: "#005ab4", color: "#fff",
        borderRadius: "12px", textDecoration: "none", fontWeight: 600,
        transition: "all 0.2s ease",
      }}>
        Go Home
      </Link>
    </div>
  );
}
