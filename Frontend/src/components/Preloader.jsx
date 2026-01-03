import { useEffect, useState } from "react";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onLoad = () => setHidden(true);
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return (
    <div className={`preload ${hidden ? "hidden" : ""}`}>
      <div className="preload-circle"></div>
      <div className="preload-text">EXNOVICTA</div>
    </div>
  );
}
