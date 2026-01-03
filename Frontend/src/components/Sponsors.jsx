export default function Sponsors() {
  return (
    <section className="section" id="sponsors">
      <div className="container">
        <div className="text-center" data-reveal>
          <p className="section-subtitle">Partners in Vibes</p>
          <h2 className="section-title">Sponsors & Collaborators</h2>
          <div className="section-divider"></div>
          <p className="muted">
            The brands and partners who keep the lights brighter, the sound
            louder, and the experience smoother.
          </p>
        </div>

        <div
          className="sponsor-strip"
          style={{ marginTop: "3rem" }}
          data-reveal="up"
        >
          <div className="sponsor-logo">
            <span>Title Sponsor</span> • Brand Nova
          </div>

          <div className="sponsor-logo">
            <span>Tech Partner</span> • ByteForge
          </div>

          <div className="sponsor-logo">
            <span>Food Partner</span> • Taste Trail
          </div>

          <div className="sponsor-logo">
            <span>Music Partner</span> • BeatHouse
          </div>

          <div className="sponsor-logo">
            <span>Education Partner</span> • Medhavi Skill University
          </div>
        </div>
      </div>
    </section>
  );
}
