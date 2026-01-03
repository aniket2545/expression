import { useEffect, useState } from "react";
import "../styles/expression.css";
import useRouteReset from "../hooks/useRouteReset";
import useScrollReveal from "../hooks/useScrollReveal";

/**
 * Props:
 *  - onLightboxOpen(type: "image"|"video", src: string)  // optional
 */
export default function Expression({ onLightboxOpen = () => {} }) {
  useRouteReset();
  useScrollReveal();

  const [images, setImages] = useState([]); // { src, alt, filename }
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // prefer env var if set, otherwise localhost
  const API_BASE = (process.env.REACT_APP_API_URL || "http://localhost:4000").replace(/\/$/, "");

  useEffect(() => {
    window.scrollTo(0, 0);

    let mounted = true;
    async function load() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`${API_BASE}/media/expression`);
        if (!res.ok) throw new Error(`Server responded ${res.status}`);
        const files = await res.json(); // array of filenames
        if (!mounted) return;

        const imgs = files
          .filter((f) => !!f) // basic sanity
          .map((filename) => {
            const src = `${API_BASE}/media/expression/${encodeURIComponent(filename)}`;
            const ext = filename.split(".").pop().toLowerCase();
            const isVideo = ["mp4", "webm", "mov"].includes(ext);
            return {
              filename,
              src,
              alt: `Expression - ${filename}`,
              type: isVideo ? "video" : "image",
            };
          });

        setImages(imgs);
      } catch (err) {
        console.error("Failed to load expression media:", err);
        setError("Failed to load media. Make sure the server is running and CORS is allowed.");
      } finally {
        if (mounted) setLoading(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, [API_BASE]);

  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <div className="hero-tag">
              <div className="hero-dot"></div>
              <span>Expression • Cultural & Literary Fest</span>
            </div>

            <h1 className="hero-title">
              Welcome to <span>Expression</span>
            </h1>

            <p className="hero-lead">
              Expression is the cultural soul of Exnovicta — a stage where poetry,
              theatre, music, films, and art collide into one unforgettable story.
            </p>

            <div className="hero-actions">
              <a href="#about" className="btn-primary">About the Fest</a>
              <a href="#artists" className="btn-ghost">Artist Gallery</a>
            </div>
          </div>

          <div className="hero-meta">
            <div className="meta-card">
              <p className="meta-label">Venue</p>
              <p className="meta-value">Main Auditorium • MSU</p>
              <p style={{ fontSize: "var(--fs-xs)", marginTop: "0.4rem" }}>
                Live performances, talks, screenings and open mics, all in one immersive space.
              </p>
            </div>

            <div className="meta-card">
              <p className="meta-label">Highlights</p>
              <p style={{ fontSize: "var(--fs-sm)" }}>
                Poetry Slams • Theatre • Short Films • Open Mics • Art Corners
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section" id="about">
        <div className="container">
          <p className="section-subtitle">About the Fest</p>
          <h2 className="section-title">Expression – In Detail</h2>
          <p className="section-text">
            Expression is where stories step off the page and onto the stage.
            It’s a living festival of ideas, emotions and voices — built for students who love to express, perform, write, and create.
          </p>

          <div className="about-grid">
            <div className="about-card">
              <h3>What Happens Here</h3>
              <p>
                Over the span of the fest, Expression transforms the campus into a creative playground:
              </p>
              <ul>
                <li>Stage plays and theatre performances</li>
                <li>Slam poetry and spoken word sessions</li>
                <li>Open mic nights for music and standup</li>
                <li>Film screenings & short film contests</li>
                <li>Art showcases, doodle walls & live sketching</li>
              </ul>
            </div>

            <div className="about-card">
              <h3>Why It Matters</h3>
              <p>
                Expression is designed to give every student a safe, loud and supportive platform to be seen and heard — whether you are stepping on stage for the hundredth time or the first time.
              </p>
              <p style={{ marginTop: "1rem" }}>
                Slogan: <strong>“Where culture meets creativity, and every voice becomes art.”</strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ARTISTS / AUTO GALLERY (fetched) */}
      <section className="section" id="artists">
        <div className="container">
          <p className="section-subtitle">Artists & Performers</p>
          <h2 className="section-title">Artist Gallery</h2>
          <p className="section-text">
            A visual wall of performers, bands, poets, and creators who defined Expression.
            Click any thumbnail to open it full-screen.
          </p>

          {loading && <p>Loading gallery…</p>}
          {error && <p className="muted" style={{ color: "salmon" }}>{error}</p>}

          <div className="gallery-grid" aria-live="polite">
            {images.map((item, i) => (
              <div
                key={item.filename + "-" + i}
                className="gallery-item"
                role="button"
                tabIndex={0}
                onClick={() => onLightboxOpen(item.type, item.src)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onLightboxOpen(item.type, item.src);
                  }
                }}
                data-type={item.type}
                data-src={item.src}
                aria-label={item.alt}
              >
                {/* If video, you might use thumbnail if you have one. For simplicity show image tag when image, else show a poster/thumb if available */}
                {item.type === "image" ? (
                  <img src={item.src} alt={item.alt} loading="lazy" />
                ) : (
                  // For videos, just show a placeholder thumbnail (server could provide one later)
                  <div style={{ padding: 18, textAlign: "center", color: "var(--white-dim)" }}>
                    <img
                      src={item.thumb || "/images/after-thumb.jpg"}
                      alt={item.alt}
                      style={{ width: "100%", height: "100%", objectFit: "cover" }}
                    />
                  </div>
                )}
              </div>
            ))}

            {!loading && images.length === 0 && (
              <p className="muted">No images have been uploaded yet for Expression.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
