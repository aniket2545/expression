import { useEffect, useState } from "react";

export default function Gallery({ onOpen }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    async function load() {
      const fests = ["expression", "novatos", "invicta"];

      const results = await Promise.all(
        fests.map((fest) =>
          fetch(`http://localhost:4000/media/${fest}`)
            .then((r) => r.json())
            .then((files) =>
              files.map((file) => ({
                type: file.endsWith(".mp4") ? "video" : "image",
                src: `http://localhost:4000/media/${fest}/${file}`,
                alt: `${fest} media`,
                fest,
              }))
            )
        )
      );

      setItems(results.flat());
    }

    load();
  }, []);

  return (
    <section className="section gallery-section" id="gallery-fests">
      <div className="container">
        <div className="text-center" data-reveal>
          <p className="section-subtitle">Memories in Motion</p>
          <h2 className="section-title">Fest Galleries</h2>
          <p className="muted">
            A simple photo wall from Expression, Novatos and Invicta — tap any
            picture to view it in fullscreen.
          </p>
        </div>

        <div className="gallery-grid" data-reveal="up">
          {items.map((item, index) => (
            <div
              key={index}
              className="gallery-item"
              tabIndex={0}
              onClick={() => onOpen(item.type, item.src)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onOpen(item.type, item.src);
                }
              }}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
