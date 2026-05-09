"use client";
import { useState, useEffect } from "react";
import { NAV_LINKS } from "@/lib/data";

interface NavbarProps {
  onRequestAccess: () => void;
}

export default function Navbar({ onRequestAccess }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  };

  const toggleMenu = () => {
    const next = !menuOpen;
    setMenuOpen(next);
    document.body.style.overflow = next ? "hidden" : "";
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-5 md:px-12 transition-all duration-300 ${
          scrolled || menuOpen
            ? "h-[60px] bg-[#050505]/95 backdrop-blur-xl border-b border-white/10"
            : "h-[72px] bg-transparent"
        }`}
      >
        {/* Logo */}
        <a
          href="/"
          className="font-syne font-black text-lg tracking-[0.2em] text-[#f5f5f0] no-underline z-10"
        >
          SOVND
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-8 list-none">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-white/60 no-underline text-xs font-medium tracking-widest uppercase hover:text-white transition-colors duration-200"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <button
          onClick={onRequestAccess}
          className="hidden md:block text-xs font-semibold tracking-widest uppercase text-[#f5f5f0] px-6 py-2.5 border border-white/30 rounded-full hover:bg-[#f5f5f0] hover:text-[#050505] transition-all duration-250 cursor-pointer"
        >
          Request Access
        </button>

        {/* Hamburger */}
        <button
          onClick={toggleMenu}
          className="md:hidden flex flex-col gap-[5px] p-1 z-10 bg-transparent border-none cursor-pointer"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-[#f5f5f0] rounded transition-all duration-300 ${
              menuOpen ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#f5f5f0] rounded transition-all duration-300 ${
              menuOpen ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-6 h-0.5 bg-[#f5f5f0] rounded transition-all duration-300 ${
              menuOpen ? "-translate-y-[7px] -rotate-45" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile full-screen menu */}
      <div
        className={`fixed inset-0 z-40 bg-[#050505] flex flex-col justify-center items-center gap-2 px-8 pt-20 pb-10 transition-all duration-300 ${
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {NAV_LINKS.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={closeMenu}
            className="font-syne font-black text-[clamp(32px,8vw,52px)] text-[#f5f5f0]/70 no-underline w-full text-center py-3 border-b border-white/10 hover:text-[#f5f5f0] hover:border-[#ff3d00] transition-all duration-200"
            style={{ transitionDelay: `${i * 40}ms` }}
          >
            {link.label}
          </a>
        ))}
        <button
          onClick={() => { closeMenu(); onRequestAccess(); }}
          className="mt-8 w-full py-4 bg-[#ff3d00] text-white font-syne font-black text-sm tracking-widest uppercase rounded-full cursor-pointer border-none hover:bg-[#ff6b35] transition-colors duration-200"
        >
          Request Access
        </button>
      </div>
    </>
  );
}
