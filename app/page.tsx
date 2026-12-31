
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Nettoyage intérieur",
    description:
      "Nettoyage intérieur automobile : aspiration approfondie, entretien des plastiques, sièges, moquettes et tapis pour retrouver un habitacle propre et soigné.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Nettoyage extérieur",
    description:
      "Lavage extérieur minutieux de votre véhicule pour éliminer les salissures et révéler l'éclat de la carrosserie.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Polissage",
    description:
      "Polissage automobile et correction des défauts visuels pour raviver la brillance de votre carrosserie.",
    icon: "✧",
  },
  {
    number: "04",
    title: "Protection céramique",
    description:
      "Traitement céramique automobile pour protéger la carrosserie et préserver durablement son aspect.",
    icon: "⬡",
  },
  {
    number: "05",
    title: "Rénovation optiques",
    description:
      "Rénovation des phares ternis et jaunis pour retrouver transparence et esthétique.",
    icon: "◎",
  },
];

const menuLinks = [
  { label: "Accueil", href: "/" },
  { label: "Prestations", href: "/prestations" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Notre atelier", href: "/#atelier" },
  { label: "Contact", href: "/#contact" },
  { label: "Nos conseils", href: "/conseils" },
];

function InteriorComparison() {
  const [position, setPosition] = useState(50);

  return (
    <div
      className="interior-comparison"
      style={
        { "--comparison-position": `${position}%` } as React.CSSProperties
      }
    >
      <Image
        src="/images/interieur-apres.jpg"
        alt="Résultat après nettoyage intérieur automobile par Master Detailing"
        fill
        sizes="(max-width: 700px) 90vw, 600px"
        className="comparison-image"
      />

      <div className="comparison-before">
        <Image
          src="/images/interieur-avant.jpg"
          alt="Habitacle automobile avant nettoyage intérieur"
          fill
          sizes="(max-width: 700px) 90vw, 600px"
          className="comparison-image"
        />
      </div>

      <span className="comparison-label comparison-label-before">
        AVANT
      </span>

      <span className="comparison-label comparison-label-after">
        APRÈS
      </span>

      <div className="comparison-handle" aria-hidden="true">
        <span>↔</span>
      </div>

      <input
        type="range"
        min="0"
        max="100"
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        className="comparison-range"
        aria-label="Faire glisser pour comparer l'intérieur avant et après nettoyage"
      />
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bannerExpanded, setBannerExpanded] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Animation automatique du bandeau Détaily
  useEffect(() => {
    if (menuOpen) {
      setBannerExpanded(false);
      return;
    }

    let openTimer: ReturnType<typeof setTimeout>;
    let closeTimer: ReturnType<typeof setTimeout>;

    const schedulePopup = () => {
      openTimer = setTimeout(() => {
        setBannerExpanded(true);

        closeTimer = setTimeout(() => {
          setBannerExpanded(false);
          schedulePopup();
        }, 6000);
      }, 20000);
    };

    schedulePopup();

    return () => {
      clearTimeout(openTimer);
      clearTimeout(closeTimer);
      setBannerExpanded(false);
    };
  }, [menuOpen]);

  return (
    <main>
      <header className="site-header">
        <a
          href="/"
          className="brand"
          aria-label="Master Detailing accueil"
          onClick={closeMenu}
        >
          <Image
            src="/images/logo-master-detailing.png"
            alt="Master Detailing - Préparation esthétique automobile"
            width={500}
            height={203}
            priority
            className="brand-logo"
          />
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="/prestations">Prestations</a>
          <a href="/tarifs">Tarifs</a>
          <a href="/#atelier">Notre atelier</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <a href="/reservation" className="header-booking">
            Réserver <span aria-hidden="true">↗</span>
          </a>

          <button
            type="button"
            className={`mobile-menu-toggle ${menuOpen ? "is-open" : ""}`}
            aria-label={menuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <button
        type="button"
        className={`mobile-menu-backdrop ${menuOpen ? "is-visible" : ""}`}
        onClick={closeMenu}
        aria-label="Fermer le menu"
        tabIndex={menuOpen ? 0 : -1}
        aria-hidden={!menuOpen}
      />

      <nav
        id="mobile-navigation"
        className={`mobile-menu-panel ${menuOpen ? "is-open" : ""}`}
        aria-label="Navigation mobile"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <div className="mobile-menu-heading">
          <span className="eyebrow">NAVIGATION</span>

          <button
            type="button"
            className="mobile-menu-close"
            onClick={closeMenu}
            aria-label="Fermer le menu"
          >
            ×
          </button>
        </div>

        <div className="mobile-menu-links">
          {menuLinks.map((link, index) => (
            <a href={link.href} key={link.href} onClick={closeMenu}>
              <span className="mobile-menu-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{link.label}</span>
              <span className="mobile-menu-arrow" aria-hidden="true">
                ↗
              </span>
            </a>
          ))}
        </div>

        <div className="mobile-menu-footer">
          <p>MASTER DETAILING</p>

          <a
            href="/reservation"
            className="mobile-menu-booking"
            onClick={closeMenu}
          >
            <span>Réserver mon rendez-vous</span>
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>

      {/* HERO - COMPOSITION PHOTOGRAPHIQUE */}

      <section className="hero">
        <div
          className="hero-photo-composition"
          aria-label="Photographies de véhicules haut de gamme"
        >
          <div
            className="hero-photo-main"
            role="img"
            aria-label="Voiture sportive noire"
          />

          <div className="hero-photo-side">
            <div
              className="hero-photo-detail"
              role="img"
              aria-label="Carrosserie automobile brillante"
            />
            <div
              className="hero-photo-interior"
              role="img"
              aria-label="Habitacle automobile haut de gamme"
            />
            <div
              className="hero-photo-shine"
              role="img"
              aria-label="Finition brillante sur une carrosserie"
            />
          </div>
        </div>

        <div className="hero-overlay" />

        <div className="hero-content">
          <p className="eyebrow">
            <span /> MASTER DETAILING · MONTÉLIMAR
          </p>

          <h1>
            L'EXIGENCE
            <br />
            DU <span>DÉTAIL.</span>
          </h1>

          <h2>Pour un véhicule comme neuf.</h2>

          <p className="hero-description">
            Nettoyage intérieur et extérieur, polissage de carrosserie
            et protection automobile. Master Detailing met son savoir-faire
            au service de la préparation esthétique automobile à Montélimar.
          </p>

          <div className="hero-buttons">
            <a href="/reservation" className="primary-button">
              Prendre rendez-vous <span aria-hidden="true">↗</span>
            </a>

            <a href="#prestations" className="secondary-button">
              Découvrir nos prestations ↓
            </a>
          </div>
        </div>

        <div className="hero-side-label">
          AUTOMOTIVE DETAILING · DRÔME
        </div>
      </section>

      {/* INTRODUCTION */}

      <section
        className="intro-section container"
        aria-labelledby="intro-title"
      >
        <div className="intro-main">
          <p className="eyebrow">LE SOIN DU DÉTAIL</p>

          <h2 id="intro-title">
            Bien plus qu'un nettoyage.
            <br />
            <span>Une véritable exigence.</span>
          </h2>

          <p className="intro-description">
            Chaque véhicule mérite une attention particulière.
            Chez Master Detailing, nous mettons notre savoir-faire
            au service de la préparation esthétique automobile
            pour révéler et préserver l'apparence de votre véhicule.
          </p>

          <p className="intro-description">
            Nettoyage intérieur et extérieur, polissage de carrosserie
            et protection : chaque prestation est réalisée avec
            précision, méthode et exigence, jusque dans les moindres détails.
          </p>

          <a href="/prestations" className="intro-link">
            Découvrir notre savoir-faire <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="intro-values">
          <div className="intro-value">
            <span className="intro-value-number">01</span>
            <div>
              <h3>Une approche personnalisée</h3>
              <p>
                Des prestations adaptées au véhicule, à son état
                et au résultat recherché.
              </p>
            </div>
          </div>

          <div className="intro-value">
            <span className="intro-value-number">02</span>
            <div>
              <h3>Le souci des finitions</h3>
              <p>
                Une attention portée aux détails pour un rendu
                propre, harmonieux et soigné.
              </p>
            </div>
          </div>

          <div className="intro-value">
            <span className="intro-value-number">03</span>
            <div>
              <h3>Le soin de votre véhicule</h3>
              <p>
                Des solutions de nettoyage et de protection
                pensées pour préserver son apparence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PRESTATIONS */}

      <section className="services-section" id="prestations">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">NOTRE SAVOIR-FAIRE</p>
              <h2>
                Nos prestations<span>.</span>
              </h2>
            </div>

            <p>
              Découvrez nos solutions de préparation esthétique
              automobile.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                {service.number === "01" ? (
                  <InteriorComparison />
                ) : (
                  <div className={`service-visual visual-${service.number}`}>
                    <span className="service-number">{service.number}</span>
                    <span className="service-icon" aria-hidden="true">
                      {service.icon}
                    </span>
                  </div>
                )}

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a href="/prestations">
                    Découvrir <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="home-navigation-buttons">
            <a href="/prestations" className="secondary-button">
              Toutes nos prestations ↗
            </a>
            <a href="/tarifs" className="secondary-button">
              Consulter nos tarifs ↗
            </a>
          </div>
        </div>
      </section>

      {/* DÉTAILY */}

      <section className="detaily-section" aria-labelledby="detaily-title">
        <div className="container detaily-layout">
          <div className="detaily-content">
            <p className="eyebrow">UN PETIT CONSEIL DE DÉTAILY</p>

            <h2 id="detaily-title">
              Le bon geste.
              <br />
              <span>Au bon moment.</span>
            </h2>

            <p>
              Prendre soin de son véhicule, c'est aussi adopter
              les bons réflexes. Détaily vous accompagne avec
              ses conseils et astuces d'entretien automobile.
            </p>

            <a href="/conseils" className="secondary-button">
              Découvrir nos conseils <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="detaily-character">
            <div className="detaily-glow" aria-hidden="true" />

            <Image
              src="/images/detaily.png"
              alt="Détaily, la mascotte officielle de Master Detailing"
              width={600}
              height={600}
              className="detaily-image"
              sizes="(max-width: 700px) 285px, (max-width: 950px) 350px, 390px"
            />

            <span className="detaily-signature">
              DÉTAILY · MASTER DETAILING
            </span>
          </div>
        </div>
      </section>

      {/* ATELIER */}

      <section className="atelier-section container" id="atelier">
        <div className="atelier-visual">
          <span>MASTER DETAILING</span>
        </div>

        <div className="atelier-content">
          <p className="eyebrow">NOTRE ATELIER</p>

          <h2>
            À vos côtés
            <br />
            <span>à Montélimar.</span>
          </h2>

          <p>
            Retrouvez Master Detailing au 9 avenue de la Feuillade,
            dans les locaux de Universal Pare-Brise.
          </p>

          <p className="atelier-address">
            9 avenue de la Feuillade
            <br />
            26200 Montélimar
          </p>

          <a
            href="https://maps.google.com/?q=9+avenue+de+la+Feuillade+26200+Montelimar"
            target="_blank"
            rel="noreferrer"
            className="secondary-button"
          >
            Nous trouver ↗
          </a>
        </div>
      </section>

      {/* CTA FINAL */}

      <section className="final-section" id="contact">
        <p className="eyebrow">MASTER DETAILING · MONTÉLIMAR</p>

        <h2>
          L'exigence du détail.
          <br />
          <span>Pour un véhicule comme neuf.</span>
        </h2>

        <p>
          Confiez-nous votre véhicule et profitez d'une préparation
          esthétique réalisée avec soin et précision.
        </p>

        <a href="/reservation" className="primary-button">
          Réserver un rendez-vous ↗
        </a>
      </section>

      {/* FOOTER */}

      <footer className="site-footer">
        <div className="footer-brand">
          <Image
            src="/images/logo-master-detailing.png"
            alt="Master Detailing"
            width={400}
            height={162}
            className="footer-logo"
          />
        </div>

        <p>© {new Date().getFullYear()} Master Detailing · Montélimar</p>

        <a href="/prestations">Nos prestations</a>
        <a href="/tarifs">Nos tarifs</a>
      </footer>

      {/* BANDEAU DÉTAILY ANIMÉ - CONSERVÉ INCHANGÉ */}

      <div
        className={`detaily-popup ${bannerExpanded ? "is-expanded" : ""}`}
        aria-label="Réservation Master Detailing"
      >
        <a
          href="/reservation"
          className="detaily-popup-compact"
          aria-label="Réserver mon rendez-vous avec Master Detailing"
          tabIndex={bannerExpanded ? -1 : 0}
        >
          <Image
            src="/images/detaily-popup.png"
            alt="Détaily, la mascotte de Master Detailing"
            width={1536}
            height={768}
            className="detaily-popup-mascot"
            sizes="105px"
          />

          <span className="detaily-compact-text">
            <strong>Prêt à sublimer votre véhicule ?</strong>
            <small>Détaily vous accompagne !</small>
          </span>

          <span className="detaily-compact-arrow" aria-hidden="true">
            ↗
          </span>
        </a>

        <a
          href="/reservation"
          className="detaily-popup-expanded"
          aria-label="Détaily vous accompagne. Réserver votre rendez-vous."
          tabIndex={bannerExpanded ? 0 : -1}
          aria-hidden={!bannerExpanded}
        >
          <Image
            src="/images/detaily-reservation.png"
            alt="Détaily vous accompagne pour réserver votre rendez-vous."
            width={2172}
            height={724}
            sizes="(max-width: 700px) 100vw, 1200px"
          />
        </a>
      </div>
    </main>
  );
}
