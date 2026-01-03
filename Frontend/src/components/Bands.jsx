export default function Bands() {
  return (
    <section className="section" id="bands">
      <div className="container">
        <div className="text-center" data-reveal>
          <p className="section-subtitle">Stage History</p>
          <h2 className="section-title">
            Bands & DJs Who Lit Up Exnovicta
          </h2>
          <div className="section-divider"></div>
          <p className="muted">
            Over the years, Exnovicta has been home to iconic nights.
          </p>
        </div>

        <div className="bands-grid" style={{ marginTop: "3rem" }}>
          <div data-reveal="left">
            <h3 className="bands-heading">Live Bands</h3>
            <div className="bands-row">
              <div className="artist-pill">Midnight Echo</div>
              <div className="artist-pill">Himalayan Pulse</div>
              <div className="artist-pill">Streetlight Souls</div>
              <div className="artist-pill">Skyline Theory</div>
            </div>

            <h3 className="bands-heading alt">DJs & Producers</h3>
            <div className="bands-row">
              <div className="artist-pill">DJ Aurora</div>
              <div className="artist-pill">DJ Rift</div>
              <div className="artist-pill">Neon Monk</div>
              <div className="artist-pill">Bassline Sage</div>
            </div>
          </div>

          <div data-reveal="right">
            <p className="bands-note">
              ✨ This list is just a glimpse. Add your real bands and DJs here
              as the legacy grows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
