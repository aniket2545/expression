export default function Sidebar({ open, onClose }) {
  return (
    <>
      {/* Overlay */}
      <div
        className={`overlay ${open ? "active" : ""}`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-top">
          <div className="logo-wrap">
            <div className="logo-mark"><span>E</span></div>
            <div className="logo-text">
              <div className="logo-title">Exnovicta</div>
              <div className="logo-sub">MSU Fest Universe</div>
            </div>
          </div>

          <button
            className="sidebar-close"
            aria-label="Close menu"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        <nav className="sidebar-nav">
          {[
            "home",
            "expression",
            "novatos",
            "invicta",
            "gallery-fests",
            "contact",
          ].map((id) => (
            <a key={id} href={`#${id}`} onClick={onClose}>
              {id}
            </a>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>
            Location: <strong>Sport Arena, Medhavi Skill University</strong>
          </p>
          <p>Gangtok, Sikkim • 737134 • India</p>
        </div>
      </aside>
    </>
  );
}
