"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaFacebookF, FaInstagram } from "react-icons/fa6";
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

      <section aria-labelledby="food-highlights-title" className="food-highlights">
        <div className="food-highlights__heading">
          <h2 id="food-highlights-title">More Than Just Coffee</h2>
        </div>
        <div className="food-highlights__grid">
          <article className="food-feature">
            <Link aria-label="Explore cheesecake menu" className="food-feature__image" href="/order">
              <Image alt="Deja Brew cheesecake poster featuring cheesecake slices" height={1041} sizes="(max-width: 760px) 100vw, 40vw" src="/images/cheesecake-poster.png" width={936} />
            </Link>
            <h3>Cheese Cake</h3>
            <p>Rich, creamy, and perfectly sweet, our cheesecake is the perfect treat for any coffee moment.</p>
          </article>
          <article className="food-feature">
            <Link aria-label="Explore pasta menu" className="food-feature__image" href="/order">
              <Image alt="Deja Brew pasta poster featuring plated pasta dishes" height={1041} sizes="(max-width: 760px) 100vw, 40vw" src="/images/pasta-poster.png" width={936} />
            </Link>
            <h3>Creamy Pasta</h3>
            <p>Indulge in our creamy, savory pasta, tossed in a rich and flavorful sauce with every bite. Comforting, satisfying, and simply irresistible.</p>
          </article>
        </div>
      </section>

      <section aria-labelledby="about-title" className="about-section reference-about" id="about">
        <div className="reference-about__heading"><h2 id="about-title">About Us</h2><p>Welcome to Deja Brew Café</p></div>
        <div className="reference-about__copy">
          <p>Welcome to <strong>Deja Brew Café</strong>, where every cup comes with a little comfort and a lot of good vibes.</p>
          <p>We&apos;re a cozy coffee shop created for coffee lovers, friends, students, and anyone looking for a relaxing place to slow down and enjoy the moment. From freshly brewed coffee to delicious treats, we believe that the best memories can start with something as simple as a good cup of coffee.</p>
          <p>Whether you&apos;re catching up with friends, working on your next big idea, or simply taking a well-deserved break, <strong>Deja Brew Café is your place to pause, sip, and enjoy.</strong></p>
        </div>
        <p className="reference-about__tagline"><strong>Good coffee. Good moments. Déjà brew.</strong></p>
      </section>

      <section className="visit-band"><p>Good coffee. Good company. No hurry.</p><Link className="button button--dark" href="/order">Order for pickup <ArrowUpRight aria-hidden="true" size={16} /></Link></section>
      <footer className="site-footer">
        <Link aria-label="NÉST Coffee home" className="brand brand--footer" href="/"><span className="brand__mark">N</span><span className="brand__name">NÉST <small>coffee</small></span></Link>
        <p>Good things, made slowly.</p><span className="site-footer__copyright">© 2026 NÉST Coffee</span>
        <div aria-label="Social media" className="site-footer__socials">
          <span aria-label="Facebook" role="img"><FaFacebookF aria-hidden="true" size={18} /></span>
          <span aria-label="Instagram" role="img"><FaInstagram aria-hidden="true" size={20} /></span>
        </div>
      </footer>
    </main>
  );
}