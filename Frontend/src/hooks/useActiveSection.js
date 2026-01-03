import { useEffect, useState } from "react";

const sections = [
  "home",
  "expression",
  "novatos",
  "invicta",
  "gallery-fests",
  "contact",
];

export default function useActiveSection() {
  const [active, setActive] = useState("home");

  useEffect(() => {
    function onScroll() {
      const scrollPos = window.scrollY + 160;
      let current = "home";

      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      });

      setActive(current);
    }

    window.addEventListener("scroll", onScroll);
    onScroll(); // initial

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return active;
}
