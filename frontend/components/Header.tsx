import { useState, useEffect, useRef } from "react";
import { Menu, ScanLine, X } from "lucide-react";
import { navigation, website, type Nav } from "../content/site";
import { Logo } from "./Logo";

export function Header({ onNavigate }: { onNavigate: (id: Nav) => void }) {
  const [menu, toggleMenu] = useState(false);
  const [section, setSection] = useState("home");
  const header = useRef<HTMLElement>(null);
  const openMenu = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const blocks = ["home", "services", "about"].map((id) => document.getElementById(id));
    function active() {
      const current = blocks.find((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= window.innerHeight * 0.3 && rect.bottom > window.innerHeight * 0.3;
      });
      setSection(current?.id ?? "");
    }
    active();
    window.addEventListener("scroll", active, { passive: true });
    return () => window.removeEventListener("scroll", active);
  }, []);
  useEffect(() => {
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menu) {
        toggleMenu(false);
        openMenu.current?.focus();
      }
    };
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) toggleMenu(false);
    };
    document.addEventListener("keydown", escape);
    document.addEventListener("pointerdown", outside);
    return () => {
      document.removeEventListener("keydown", escape);
      document.removeEventListener("pointerdown", outside);
    };
  }, [menu]);
  function navigate(id: Nav) {
    toggleMenu(false);
    onNavigate(id);
  }
  const trackButton = (
    <button className="track-btn caps" onClick={() => navigate("tracking")}>
      <ScanLine size={19} />
      Track shipment
    </button>
  );
  return (
    <header className={"site-head" + (menu ? " expanded" : "")} ref={header}>
      <div className="wrap header-row">
        <a
          href="#home"
          aria-label={website + " home"}
          onClick={(e) => {
            e.preventDefault();
            navigate("home");
          }}
        >
          <Logo />
        </a>
        <nav id="nav" aria-label="Main navigation">
          {navigation.map(([id, label]) => (
            <button
              key={id}
              aria-current={section === id ? "location" : undefined}
              className="caps"
              onClick={() => navigate(id)}
            >
              {label}
            </button>
          ))}
        </nav>
        {trackButton}
        <button
          className="menu-btn"
          ref={openMenu}
          aria-label={menu ? "Close navigation" : "Open navigation"}
          aria-controls="nav"
          aria-expanded={menu}
          onClick={() => toggleMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
