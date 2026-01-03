import { useEffect, useState } from "react";
import "../styles/novatos.css";
import useRouteReset from "../hooks/useRouteReset";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Novatos({ onLightboxOpen = () => {} }) {
  useRouteReset();
  useScrollReveal();

  const [media, setMedia] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_BASE = (process.env.REACT_APP_API_URL || "http://localhost:4000").replace(/\/$/, "");

  useEffect(() => {
    window.scrollTo(0, 0);

    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");

      try {
        const res = await fetch(`${API_BASE}/media/novatos`);
        if (!res.ok) throw new Error(`Server responded ${res.status}`);
        const files = await res.json(); // [{ filename, uploadedAt }]

        if (!mounted) return;

        const mapped = files.map(({ filename, uploadedAt }) => {
          const src = `${API_BASE}/media/novatos/${encodeURIComponent(filename)}`;
          const ext = filename.split(".").pop().toLowerCase();
          const isVideo = ["mp4", "webm", "mov"].includes(ext);

          return {
            filename,
            src,
            type: isVideo ? "video" : "image",
            alt: `Novatos - ${filename}`,
            year: new Date(uploadedAt).getFullYear()
          };
        });

        setMedia(mapped);
      } catch (err) {
        console.error("Failed to load novatos media:", err);
        setError("Failed to load gallery. Is the server running?");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [API_BASE]);

  const groupedByYear = media.reduce((acc, item) => {
    acc[item.year] = acc[item.year] || [];
    acc[item.year].push(item);
    return acc;
  }, {});

  const years = Object.keys(groupedByYear).sort((a, b) => b - a);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <div className="hero-dot"></div>
              <span>Novatos • Freshers & Talent Fest</span>
            </div>

            <h1 className="hero-title">
              Welcome to <span>Novatos</span>
            </h1>

            <p className="hero-lead">
              Novatos is your first big step into the MSU universe — a fest designed
              for freshers to take the stage, break the ice, and own the spotlight.
            </p>

            <div className="hero-actions">
              <a href="#about" className="btn btn-primary">About the Fest</a>
              <a href="#artists" className="btn btn-ghost">Artist Gallery</a>
            </div>
          </div>

          <div className="hero-meta">
            <div className="meta-card">
              <p className="meta-label">Vibe</p>
              <p className="meta-value">Welcome to the Family</p>
              <p style={{ fontSize: "var(--fs-xs)", marginTop: "0.4rem" }}>
                From fresher walks to talent showcases, Novatos is your first “this is my college” moment.
              </p>
            </div>

            <div className="meta-card">
              <p className="meta-label">Highlights</p>
              <p style={{ fontSize: "var(--fs-sm)" }}>
                Mr & Ms Fresher • Talent Hunt • Fun Games • Live Performances
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <p className="section-subtitle">About the Fest</p>
          <h2 className="section-title">Novatos – In Detail</h2>
          <p className="section-text">
            Novatos is the grand welcome ceremony for every new batch. It’s where you meet your people and start building your campus story.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="artists">
        <div className="container">
          <p className="section-subtitle">Faces of Novatos</p>
          <h2 className="section-title">Artist & Fresher Gallery</h2>
          <p className="section-text">
            A wall of freshers, performers and squads that defined Novatos.
          </p>

          {loading && <p>Loading gallery…</p>}
          {error && <p style={{ color: "salmon" }}>{error}</p>}

          {years.map((year) => (
            <div key={year} style={{ marginBottom: "3rem" }}>
              <h3 className="year-heading">{year}</h3>

              <div className="gallery-grid">
                {groupedByYear[year].map((item, i) => (
                  <div
                    key={item.filename + "-" + i}
                    className="gallery-item"
                    tabIndex={0}
                    role="button"
                    onClick={() => onLightboxOpen(item.type, item.src)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        onLightboxOpen(item.type, item.src);
                      }
                    }}
                  >
                    {item.type === "image" ? (
                      <img src={item.src} alt={item.alt} loading="lazy" />
                    ) : (
                      <img src="/images/after-thumb.jpg" alt={item.alt} loading="lazy" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          {!loading && media.length === 0 && (
            <p className="muted">No media uploaded yet for Novatos.</p>
          )}
        </div>
      </section>
    </main>
  );
}
