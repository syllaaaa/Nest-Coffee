"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import SiteHeader from "./site-header";

export default function CafeHome() {
  const drinks = [
    { name: "Spanish Latte", image: "/images/spanish.png" },
    { name: "Matcha Latte", image: "/images/matcha.png" },
    { name: "Americano", image: "/images/americano.png" },
    { name: "Strawberry Matcha", image: "/images/strawberry.png" },
  ];

  return (
    <main className="home-page">
      <section aria-labelledby="hero-title" className="hero">
        <Image alt="The warm counter and pendant lights at NÉST Coffee" className="hero__background" fill priority sizes="100vw" src="/images/hero-drinks.png" />
        <div className="hero__shade" />
        <SiteHeader />
        <div className="hero__content">
          <h1 id="hero-title">Deja brew<br />cafe</h1>
          <p className="hero__lead">Your favorite brew, again and again.</p>
          <p className="hero__note">A cozy spot where every cup feels familiar, comforting, and worth coming back for.</p>
        </div>
      </section>

      <section aria-labelledby="menu-title" className="menu-section reference-menu" id="menu">
        <div className="reference-menu__heading"><h2 id="menu-title">A Cup Close to Our Hearts</h2><p>Made with care, shared with you.</p></div>
        <div className="reference-drinks">
          {drinks.map((drink, index) => (
            <Link aria-label={`Order ${drink.name}`} className={`reference-drink reference-drink--crop-${index}`} href="/order" key={drink.name}>
              <Image alt={drink.name} className="reference-drink__image" fill sizes="(max-width: 760px) 43vw, 20vw" src={drink.image} />
              <span className="reference-drink__arrow"><ArrowUpRight aria-hidden="true" size={15} /></span>
            </Link>
          ))}
        </div>
        <div className="reference-menu__copy"><p>This is one of the coffees we&apos;re most proud to share with you. We created it with the kind of flavour we personally love - smooth, comforting, and just the right amount of sweetness.</p><p>It&apos;s become a favorite among our customers, and honestly, we understand why. Every cup is made with care, hoping it becomes part of your own little coffee moment.</p></div>
      </section>

      <section aria-labelledby="about-title" className="about-section reference-about" id="about">
        <div className="reference-about__heading"><h2 id="about-title">More Than Just Coffee</h2><p>Good things to stay for.</p></div>
        <div className="reference-about__cards">
          <Link className="reference-about-card" href="/order"><Image alt="Cheesecake selection" height={1041} sizes="(max-width: 760px) 70vw, 28vw" src="/images/pasta-poster.png" width={936} /><div><strong>Cheese Cake</strong><span>Rich, creamy, and perfectly sweetour cheesecake is the perfect treat for any coffee moment.</span></div></Link>
          <Link className="reference-about-card" href="/order"><Image alt="Creamy pasta selection" height={1041} sizes="(max-width: 760px) 70vw, 28vw" src="/images/cheesecake-poster.png" width={936} /><div><strong>Creamy Pasta</strong><span>Indulge in our creamy, savory pasta, tossed in a rich and flavorful sauce with every bite.</span></div></Link>
        </div>
        <Link className="reference-about__link" href="/order">Explore the full menu <ArrowRight aria-hidden="true" size={16} /></Link>
      </section>

      <section className="visit-band"><p>Good coffee. Good company. No hurry.</p><Link className="button button--dark" href="/order">Order for pickup <ArrowUpRight aria-hidden="true" size={16} /></Link></section>
      <footer className="site-footer">
        <Link aria-label="NÉST Coffee home" className="brand brand--footer" href="/"><span className="brand__mark">N</span><span className="brand__name">NÉST <small>coffee</small></span></Link>
        <p>Good things, made slowly.</p><span>© 2026 NÉST Coffee · La Union</span>
      </footer>
    </main>
  );
}