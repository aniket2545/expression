export default function Hero() {
  return (
    <section className="hero" id="home">
      {/* BACKGROUND VIDEO */}
      <div className="hero-bg-video">
        <video
          src="/assets/video/hero-party.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
      </div>

      {/* OVERLAYS */}
      <div className="hero-overlay"></div>
      <div className="hero-shape shape-1"></div>
      <div className="hero-shape shape-2"></div>

      <div className="container hero-grid">
        {/* LEFT CONTENT */}
        <div data-reveal="left">
          <div className="hero-tagline-row">
            <div className="hero-pill">
              <div className="hero-pill-dot"></div>
              <span>
                Medhavi Skill University • <span>Fest Verse</span>
              </span>
            </div>
            <span className="badge-pill">Live • Loud • Limitless</span>
          </div>

          <h1 className="hero-title">
            RISE. FIGHT. CONQUER.
            <br />
            <span className="highlight">
              INVICTA CELEBRATES THE WARRIOR IN YOU.
            </span>
          </h1>

          <p className="hero-lead">
            Come and join us at the amazing day.
          </p>

          <div className="hero-actions">
            <a href="#expression" className="btn-primary">
              ✨ View Fests
            </a>
            <a href="#expression" className="btn-ghost">
              View Fest Lineup
            </a>
          </div>

          <div className="hero-fest-strip">
            <div className="hero-fest-pill">
              Expression • <span>Culture + Literature</span>
            </div>
            <div className="hero-fest-pill">
              Novatos • <span>Freshers & Talent</span>
            </div>
            <div className="hero-fest-pill">
              Invicta • <span>Sports & Esports</span>
            </div>
          </div>
        </div>

        {/* RIGHT META */}
        <div className="hero-meta" data-reveal="right">
          <div className="hero-meta-card">
            <div className="hero-meta-card-inner">
              <p className="meta-label">Venue</p>
              <p className="meta-value">Sport Arena, MSU</p>
              <p className="meta-sub">
                Singtam • Gangtok • Sikkim • 737134
              </p>
            </div>
          </div>

          <div className="hero-meta-card">
            <div className="hero-meta-card-inner">
              <p className="meta-label">Fest Hours</p>
              <p className="meta-value">8:00 AM – 6:00 PM</p>
              <p className="meta-sub">
                Expression • Novatos • Invicta — happening back-to-back in one
                massive celebration.
              </p>
            </div>
          </div>

          <div className="hero-floating-badge">
            🔊 <span>Live stages</span> • DJs • Food lanes • After-movies
          </div>
        </div>
      </div>

      {/* SCROLL INDICATOR */}
      <div className="scroll-indicator">
        <span>Scroll</span>
        <div className="scroll-indicator-dot"></div>
      </div>
    </section>
  );
}
