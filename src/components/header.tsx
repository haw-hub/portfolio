"use client";
import { useEffect, useState } from "react";
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = ["About", "Services", "Projects", "Skills", "Contact"];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return <header className={`header${scrolled ? " scrolled" : ""}`}>
    <a href="#home" className="logo" aria-label="Home"><span>✳</span> HTETAUNG WAI</a>
    <button className={`menu-button${open ? " active" : ""}`} onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle navigation"><i/><i/></button>
    <nav className={open ? "open" : ""}>
      {links.map(link => <a key={link} onClick={() => setOpen(false)} href={`#${link.toLowerCase()}`}>{link}</a>)}
      <a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Start a project <span>↗</span></a>
    </nav>
  </header>;
}
