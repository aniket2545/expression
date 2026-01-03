import { useEffect, useRef } from "react";

export default function Lightbox({ open, type, src, onClose }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!open || !video) return;

    video.play().catch(() => {});

    return () => {
      video.pause();
      video.currentTime = 0;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="lightbox open" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose}>
          ✕
        </button>

        {type === "video" ? (
          <video
            ref={videoRef}
            src={src}
            controls
            className="lightbox-media"
          />
        ) : (
          <img src={src} alt="" className="lightbox-media" />
        )}
      </div>
    </div>
  );
}
