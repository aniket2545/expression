import { useEffect, useState } from "react";
import "../styles/invicta.css";
import useRouteReset from "../hooks/useRouteReset";
import useScrollReveal from "../hooks/useScrollReveal";

export default function Invicta({ onLightboxOpen = () => {} }) {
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
        const res = await fetch(`${API_BASE}/media/invicta`);
        if (!res.ok) throw new Error(`Server responded ${res.status}`);
        const files = await res.json(); // [{ filename, uploadedAt }]

        if (!mounted) return;

        const mapped = files.map(({ filename, uploadedAt }) => {
          const src = `${API_BASE}/media/invicta/${encodeURIComponent(filename)}`;
          const ext = filename.split(".").pop().toLowerCase();
          const isVideo = ["mp4", "webm", "mov"].includes(ext);

          return {
            filename,
            src,
            type: isVideo ? "video" : "image",
            alt: `Invicta - ${filename}`,
            year: new Date(uploadedAt).getFullYear()
          };
        });

        setMedia(mapped);
      } catch (err) {
        console.error("Failed to load invicta media:", err);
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
              <span>Invicta • Sports & Esports Fest</span>
            </div>

            <h1 className="hero-title">
              Welcome to <span>Invicta</span>
            </h1>

            <p className="hero-lead">
              Invicta is the arena of champions — where sweat, focus, and team spirit collide on the ground and on the screen.
            </p>

            <div className="hero-actions">
              <a href="#about" className="btn btn-primary">About the Fest</a>
              <a href="#athletes" className="btn btn-ghost">Athlete Gallery</a>
            </div>
          </div>

          <div className="hero-meta">
            <div className="meta-card">
              <p className="meta-label">Vibe</p>
              <p className="meta-value">Play. Fight. Conquer.</p>
              <p style={{ fontSize: "var(--fs-xs)", marginTop: "0.4rem" }}>
                From football and basketball to esports tournaments, Invicta celebrates every warrior.
              </p>
            </div>

            <div className="meta-card">
              <p className="meta-label">Highlights</p>
              <p style={{ fontSize: "var(--fs-sm)" }}>
                Outdoor Sports • House vs House • Esports • Strength Games
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <p className="section-subtitle">About the Fest</p>
          <h2 className="section-title">Invicta – In Detail</h2>
          <p className="section-text">
            Invicta is the battleground of Exnovicta. It’s where adrenaline replaces fear, and teams leave everything on the field — and the scoreboard.
          </p>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section" id="athletes">
        <div className="container">
          <p className="section-subtitle">Teams & Players</p>
          <h2 className="section-title">Athlete Gallery</h2>
          <p className="section-text">
            Squads, captains, clutch moments, and victory shots — a wall for Invicta warriors.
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
            <p className="muted">No media uploaded yet for Invicta.</p>
          )}
        </div>
      </section>
    </main>
  );
}
