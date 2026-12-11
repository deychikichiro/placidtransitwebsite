"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Icon from "@/components/Icon";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navBg = isHome
    ? scrolled
      ? "bg-brand-black/95 backdrop-blur-md shadow-lg shadow-black/30"
      : "bg-black/50 backdrop-blur-sm"
    : "bg-brand-black";

  return (
    <>
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 flex-shrink-0" onClick={() => setMenuOpen(false)}>
          <Image src="/logo.png" alt="Placid Transit logo" width={694} height={786} priority className="h-11 w-auto" />
          <div className="leading-tight">
            <span className="block text-white font-semibold text-[1.05rem] tracking-wide" style={{ fontFamily: "'Playfair Display', serif" }}>
              Placid Transit
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{ color: '#ffffff' }}
                className={`px-4 py-2 rounded text-sm font-semibold transition-colors ${
                  active
                    ? "bg-white/10"
                    : "opacity-80 hover:opacity-100 hover:bg-white/10"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3 flex-shrink-0">
          <a
            href="tel:3127715837"
            style={{ color: '#ffffff' }}
            className="inline-flex items-center gap-2 text-sm font-semibold transition-colors border border-white/50 hover:border-white px-4 py-2 rounded"
          >
            <Icon name="phone" className="w-4 h-4" />
            (312) 771-5837
          </a>
          <Link
            href="/contact"
            className="bg-brand-red hover:bg-brand-red-dark text-white text-sm font-semibold px-5 py-2 rounded transition-colors"
          >
            Free Quote
          </Link>
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden flex flex-col gap-[5px] p-2 focus:outline-none"
          aria-label="Toggle menu"
        >
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-opacity duration-300 ${menuOpen ? "opacity-0" : ""}`}
          />
          <span
            className={`block w-6 h-0.5 bg-white transition-transform duration-300 ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`}
          />
        </button>
      </div>

    </header>

      {/* Mobile menu — outside header to avoid iOS backdrop-filter stacking context bug */}
      <div
        className={`md:hidden fixed inset-0 top-[68px] bg-brand-black transition-transform duration-300 z-[45] ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col px-6 pt-2 pb-6">
          {navLinks.map((link) => {
            const active = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                style={{ color: active ? "#E8294A" : "#ffffff", fontFamily: "'Playfair Display', serif" }}
                className="flex items-center justify-between text-2xl py-4 border-b border-white/10"
              >
                {link.label}
                <Icon name="chevronRight" className="w-5 h-5 opacity-40" />
              </Link>
            );
          })}
          <div className="pt-8 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-brand-red text-white py-3.5 rounded-lg font-semibold"
            >
              Get a Free Quote
              <Icon name="arrowRight" className="w-4 h-4" strokeWidth={2} />
            </Link>
            <a
              href="tel:3127715837"
              style={{ color: '#ffffff' }}
              className="flex items-center justify-center gap-2 border border-white/30 py-3.5 rounded-lg font-semibold"
            >
              <Icon name="phone" className="w-4 h-4" />
              (312) 771-5837
            </a>
            <p className="text-center text-white/40 text-xs mt-2">Available 7 days a week · Chicagoland</p>
          </div>
        </nav>
      </div>
    </>
  );
}
