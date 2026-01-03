import { Suspense, lazy, useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Expression from "./pages/Expression";
import Novatos from "./pages/Novatos";
import Invicta from "./pages/Invicta";
import Admin from "./pages/Admin";

const FestModal = lazy(() => import("./components/FestModal"));
const Lightbox = lazy(() => import("./components/Lightbox"));

function Layout({ children }) {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith("/admin");

  return (
    <>
      {!isAdmin && <Header />}
      {children}
      {!isAdmin && <Footer />}
    </>
  );
}

export default function App() {
  const [festOpen, setFestOpen] = useState(false);
  const [activeFest, setActiveFest] = useState(null);

  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxType, setLightboxType] = useState("image");
  const [lightboxSrc, setLightboxSrc] = useState("");

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === "Escape") {
        setFestOpen(false);
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route
            path="/"
            element={
              <Home
                onFestOpen={(key) => {
                  setActiveFest(key);
                  setFestOpen(true);
                }}
                onLightboxOpen={(type, src) => {
                  setLightboxType(type);
                  setLightboxSrc(src);
                  setLightboxOpen(true);
                }}
              />
            }
          />

          <Route path="/expression" element={<Expression />} />
          <Route path="/novatos" element={<Novatos />} />
          <Route path="/invicta" element={<Invicta />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </Layout>

      <Suspense fallback={null}>
        <FestModal
          open={festOpen}
          festKey={activeFest}
          onClose={() => setFestOpen(false)}
        />
        <Lightbox
          open={lightboxOpen}
          type={lightboxType}
          src={lightboxSrc}
          onClose={() => setLightboxOpen(false)}
        />
      </Suspense>
    </BrowserRouter>
  );
}
