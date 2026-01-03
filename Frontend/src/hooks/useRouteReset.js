import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function useRouteReset() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Reset scroll
    window.scrollTo(0, 0);

    // Reset reveal animations
    document
      .querySelectorAll(".revealed")
      .forEach(el => el.classList.remove("revealed"));

  }, [pathname]);
}
