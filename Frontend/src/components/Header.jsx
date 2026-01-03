import { useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import Sidebar from "./Sidebar";
import useActiveSection from "../hooks/useActiveSection";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();
  const location = useLocation();

  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <NavLink to="/" className="logo-wrap">
            <div className="logo-mark">
              <span>E</span>
            </div>
            <div className="logo-text">
              <div className="logo-title">EXNOVICTA</div>
              <div className="logo-sub">
                Expression • Novatos • Invicta
              </div>
            </div>
          </NavLink>

          <nav className="nav">
            {[
              ["home", "Home", "/"],
              ["expression", "Expression", "/expression"],
              ["novatos", "Novatos", "/novatos"],
              ["invicta", "Invicta", "/invicta"],
              ["gallery-fests", "Gallery", "/#gallery-fests"],
              ["contact", "Contact", "/#contact"],
            ].map(([id, label, path]) =>
              isHome && path.startsWith("/#") ? (
                <a
                  key={id}
                  href={path}
                  className={`nav-link ${
                    active === id ? "active" : ""
                  }`}
                >
                  {label}
                </a>
              ) : (
                <NavLink
                  key={id}
                  to={path}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? "active" : ""}`
                  }
                  end={path === "/"}
                >
                  {label}
                </NavLink>
              )
            )}
          </nav>

          <button
            className={`hamburger ${open ? "active" : ""}`}
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
            <span className="hamburger-line line-top"></span>
            <span className="hamburger-line line-mid"></span>
            <span className="hamburger-line line-btm"></span>
          </button>
        </div>
      </header>

      <Sidebar open={open} onClose={() => setOpen(false)} />
    </>
  );
}
