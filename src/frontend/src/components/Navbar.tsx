import { NAV_LINKS } from "@/types";
import { Link, useRouter } from "@tanstack/react-router";
import { Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Ripple {
  id: number;
  x: number;
  y: number;
}

function useRipple() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const nextId = useRef(0);

  const trigger = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = nextId.current++;
    setRipples((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);
  };

  return { ripples, trigger };
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();
  const currentPath = router.state.location.pathname;
  const { ripples, trigger } = useRipple();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
      style={{
        background: "rgba(255,255,255,0.95)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(0,0,0,0.08)",
      }}
    >
      <nav className="container max-w-7xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2">
        {/* Logo */}
        <Link
          to="/"
          onClick={handleNavClick}
          className="flex items-center gap-1.5 shrink-0 animate-click group"
          data-ocid="nav.logo_link"
        />

        {/* All Nav Links — always horizontal, all screen sizes */}
        <ul className="flex items-center gap-0.5 sm:gap-1 md:gap-2 flex-wrap justify-center flex-1 min-w-0">
          {NAV_LINKS.map((link) => {
            const isActive = currentPath === link.href;
            return (
              <li key={link.label} className="shrink-0">
                <Link
                  to={link.href}
                  onClick={handleNavClick}
                  className={`relative inline-flex items-center px-1.5 sm:px-2.5 md:px-3.5 py-1 sm:py-1.5 text-xs sm:text-sm font-medium rounded-md transition-all duration-200 group
                    ${
                      isActive
                        ? "text-blue-600"
                        : "text-slate-700 hover:text-blue-600"
                    }`}
                  data-ocid={`nav.${link.label.toLowerCase()}_link`}
                >
                  {link.label}
                  {/* Active underline */}
                  <span
                    className={`absolute bottom-0 left-1.5 right-1.5 h-0.5 rounded-full bg-blue-500 transition-all duration-200 origin-left
                      ${isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0 group-hover:scale-x-100 group-hover:opacity-60"}`}
                  />
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTA Button with ripple VFX */}
        <div className="shrink-0">
          <a
            href="https://wa.me/918333066784"
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => trigger(e)}
            className="btn-vfx relative overflow-hidden inline-flex items-center gap-1.5 px-2.5 sm:px-4 md:px-5 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-semibold text-white select-none animate-click"
            style={{
              background: "linear-gradient(135deg, #2563eb, #4f46e5)",
              boxShadow: "0 2px 8px rgba(79,70,229,0.35)",
            }}
            data-ocid="nav.request_quote_button"
          >
            <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span className="hidden sm:inline">Get a Quote</span>
            <span className="sm:hidden">Quote</span>

            {/* Ripple spans */}
            {ripples.map((r) => (
              <span
                key={r.id}
                className="pointer-events-none absolute rounded-full animate-ripple"
                style={{
                  left: r.x,
                  top: r.y,
                  width: 8,
                  height: 8,
                  marginLeft: -4,
                  marginTop: -4,
                  background: "rgba(255,255,255,0.5)",
                }}
              />
            ))}
          </a>
        </div>
      </nav>
    </header>
  );
}
