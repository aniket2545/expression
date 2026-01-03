export default function FestCards({ onOpen }) {
  return (
    <section className="section" id="expression">
      <div className="container">
        {/* SECTION HEADER */}
        <div className="text-center" data-reveal>
          <p className="section-subtitle">The Fest Universe</p>
          <h2 className="section-title">
            Expression • Novatos • Invicta
          </h2>
          <div className="section-divider"></div>
          <p className="muted">
            Three unique festivals, one shared heartbeat. Each fest in
            Exnovicta has its own story, mood, and madness.
          </p>
        </div>

        {/* FEST GRID */}
        <div className="fest-grid">
          {/* Expression */}
          <article
            className="fest-card fest-expression"
            data-reveal="left"
            tabIndex={0}
            onClick={() => onOpen("expression")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen("expression");
              }
            }}
          >
            <div className="fest-card-inner">
              <p className="fest-label">
                Cultural & Literary Fest
              </p>
              <h3 className="fest-name">Expression</h3>
              <p className="fest-tagline">
                Poetry, theatre, music and art — the cultural
                night that turns MSU into a live stage.
              </p>
              <div className="fest-card-accent"></div>
              <div className="fest-card-hint">
                Hover or tap to view full details
              </div>
            </div>
          </article>

          {/* Novatos */}
          <article
            className="fest-card fest-novatos"
            id="novatos"
            data-reveal="up"
            tabIndex={0}
            onClick={() => onOpen("novatos")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen("novatos");
              }
            }}
          >
            <div className="fest-card-inner">
              <p className="fest-label">
                Freshers & Talent Fest
              </p>
              <h3 className="fest-name">Novatos</h3>
              <p className="fest-tagline">
                Freshers’ runway, games and talent shows —
                your first college night you never forget.
              </p>
              <div className="fest-card-accent"></div>
              <div className="fest-card-hint">
                Hover or tap to view full details
              </div>
            </div>
          </article>

          {/* Invicta */}
          <article
            className="fest-card fest-invicta"
            id="invicta"
            data-reveal="right"
            tabIndex={0}
            onClick={() => onOpen("invicta")}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onOpen("invicta");
              }
            }}
          >
            <div className="fest-card-inner">
              <p className="fest-label">
                Sports & Esports Fest
              </p>
              <h3 className="fest-name">Invicta</h3>
              <p className="fest-tagline">
                Daytime adrenaline with sports, house clashes
                and esports battles across the arena.
              </p>
              <div className="fest-card-accent"></div>
              <div className="fest-card-hint">
                Hover or tap to view full details
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
