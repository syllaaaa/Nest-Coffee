"use client";

import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Link aria-label="NÉST Coffee home" className="brand" href="/" onClick={() => setMenuOpen(false)}>
        <span className="brand__mark">N</span><span className="brand__name">NÉST <small>coffee</small></span>
      </Link>
      <nav aria-label="Main navigation" className={`site-nav${menuOpen ? " site-nav--open" : ""}`}>
        <Link href="/" onClick={() => setMenuOpen(false)}>Home</Link>
        <Link href="/#menu" onClick={() => setMenuOpen(false)}>Menu</Link>
        <Link href="/#about" onClick={() => setMenuOpen(false)}>About us</Link>
      </nav>
      <div className="site-header__actions">
        <Link className="button button--light header-order" href="/order">Order now <ArrowUpRight aria-hidden="true" size={16} /></Link>
        <button aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation" : "Open navigation"} className="icon-button menu-toggle" onClick={() => setMenuOpen((open) => !open)} type="button">
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>
    </header>
  );
}