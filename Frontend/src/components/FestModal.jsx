import { useEffect } from "react";

const festData = {
  expression: {
    label: "Cultural & Literary Fest",
    title: "Expression",
    tagline: "Where culture meets creativity.",
    body:
      "Expression is the cultural and literary soul of Exnovicta — poetry slams, theatre, music, art, and performances that turn the campus into a stage.",
    poster: "images/expression-poster.jpg",
    link: "/expression",
  },
  novatos: {
    label: "Freshers & Talent Fest",
    title: "Novatos",
    tagline: "Your first college night you never forget.",
    body:
      "Novatos welcomes every fresher with ramp walks, games, and talent rounds that turn strangers into friends.",
    poster: "images/novatos-poster.jpg",
    link: "/novatos",
  },
  invicta: {
    label: "Sports & Esports Fest",
    title: "Invicta",
    tagline: "Rise. Fight. Conquer.",
    body:
      "Invicta is where competitive spirit explodes — sports, house clashes and esports battles across the arena.",
    poster: "images/invicta-poster.jpg",
    link: "/invicta",
  },
};

export default function FestModal({ open, festKey, onClose }) {
  const data = festData[festKey];

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || !data) return null;

  return (
    <div className="fest-modal open" onClick={onClose}>
      <div className="fest-modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="fest-modal-close" onClick={onClose}>
          ✕
        </button>

        <div className="fest-modal-grid">
          <div className="fest-modal-left">
            <div className="fest-modal-poster-wrap">
              <img
                src={data.poster}
                alt={data.title}
                className="fest-modal-poster"
              />
            </div>
          </div>

          <div className="fest-modal-right">
            <p className="fest-modal-label">{data.label}</p>
            <h3 className="fest-modal-title">{data.title}</h3>
            <p className="fest-modal-tagline">{data.tagline}</p>
            <p className="fest-modal-body">{data.body}</p>

            <a href={data.link} className="btn-primary fest-modal-btn">
              View Fest
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
