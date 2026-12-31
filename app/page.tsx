
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const services = [
  {
    number: "01",
    title: "Nettoyage intérieur",
    description:
      "Redonnez fraîcheur et propreté à votre habitacle. Nous prenons soin des sièges, moquettes, tapis et plastiques pour un intérieur propre et soigné.",
    icon: "✦",
  },
  {
    number: "02",
    title: "Nettoyage extérieur",
    description:
      "Retrouvez une carrosserie propre et éclatante. Notre lavage extérieur minutieux élimine les salissures et soigne chaque finition.",
    icon: "◈",
  },
  {
    number: "03",
    title: "Polissage",
    description:
      "Ravivez la brillance de votre carrosserie. Le polissage permet d'atténuer les micro-rayures et les défauts visuels.",
    icon: "✧",
  },
  {
    number: "04",
    title: "Protection céramique",
    description:
      "Préservez l'éclat de votre carrosserie grâce à un traitement céramique qui facilite l'entretien et sublime la finition.",
    icon: "⬡",
  },
  {
    number: "05",
    title: "Rénovation optiques",
    description:
      "Redonnez transparence et clarté à vos phares ternis ou jaunis grâce à une rénovation soignée.",
    icon: "◎",
  },
  {
    number: "06",
    title: "Recharge climatisation",
    description:
      "Retrouvez le confort thermique de votre véhicule grâce à une recharge de climatisation adaptée à son gaz.",
    icon: "❄",
  },
];

const menuLinks = [
  { label: "Accueil", href: "/" },
  { label: "Prestations", href: "/prestations" },
  { label: "Tarifs", href: "/tarifs" },
  { label: "Nos réalisations", href: "/realisations" },
  { label: "Notre atelier", href: "/#atelier" },
  { label: "Contact", href: "/#contact" },
  { label: "Nos conseils", href: "/conseils" },
];

function CalendarIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="18" height="16" rx="2" />
      <path d="M16 3v4M8 3v4M3 10h18" />
      <path d="m9 15 2 2 4-4" />
    </svg>
  );
}

function LocationIcon() {
  return (
    <svg
      width="19"
      height="19"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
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
      if (event.key === "Escape") setMenuOpen(false);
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
          <a href="/realisations">Réalisations</a>
          <a href="/#atelier">Notre atelier</a>
          <a href="/#contact">Contact</a>
        </nav>

        <div className="header-actions">
          <a href="/reservation" className="header-booking">
            <CalendarIcon />
            Réserver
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

      {/* HERO */}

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

          <p className="hero-location">
            <span aria-hidden="true">⌖</span>
            9 avenue de la Feuillade · 26200 Montélimar
          </p>

          <h1>
            L'EXIGENCE
            <br />
            DU <span>DÉTAIL.</span>
          </h1>

          <h2>Pour un véhicule comme neuf.</h2>

          <p className="hero-description">
            Spécialiste de la préparation esthétique automobile à Montélimar,
            Master Detailing prend soin de votre véhicule : nettoyage
            intérieur et extérieur, polissage, protection céramique,
            rénovation des optiques et recharge de climatisation.
            Notre objectif : vous offrir un résultat soigné, adapté
            à votre véhicule et à vos attentes.
          </p>

          <div className="hero-buttons">
            <a href="/reservation" className="primary-button">
              <CalendarIcon />
              Prendre rendez-vous
            </a>
            <a href="#prestations" className="secondary-button">
              Découvrir nos prestations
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
            Chaque détail
            <br />
            <span>fait la différence.</span>
          </h2>

          <p className="intro-description">
            Un véhicule bien entretenu mérite bien plus qu'un simple
            nettoyage. Nous accordons une attention particulière
            aux surfaces, aux finitions et aux zones souvent oubliées
            pour retrouver un aspect propre et harmonieux.
          </p>

          <p className="intro-description">
            Chaque intervention commence par l'évaluation de votre véhicule
            afin de vous orienter vers la solution la plus adaptée,
            avec une méthode de travail rigoureuse et des produits
            sélectionnés pour leur efficacité.
          </p>

          <a href="/prestations" className="intro-link">
            Découvrir notre savoir-faire
          </a>
        </div>

        <div className="intro-values">
          <div className="intro-value">
            <span className="intro-value-number">01</span>
            <div>
              <h3>Un diagnostic adapté</h3>
              <p>
                Nous tenons compte de l'état de votre véhicule
                et de vos attentes avant chaque intervention.
              </p>
            </div>
          </div>

          <div className="intro-value">
            <span className="intro-value-number">02</span>
            <div>
              <h3>Des gestes maîtrisés</h3>
              <p>
                Des méthodes et des produits choisis selon
                les surfaces et les besoins de votre véhicule.
              </p>
            </div>
          </div>

          <div className="intro-value">
            <span className="intro-value-number">03</span>
            <div>
              <h3>Des finitions soignées</h3>
              <p>
                Le souci du détail jusque dans les zones
                les moins visibles pour un résultat harmonieux.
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
              Des solutions pour entretenir, rénover et protéger votre véhicule.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div
                  className={`service-visual service-photo visual-${service.number}`}
                >
                  <Image
                    src={
                      service.number === "01"
                        ? "/images/nettoyage-interieur.jpg"
                        : service.number === "02"
                          ? "/images/nettoyage-exterieur.jpg"
                          : service.number === "03"
                            ? "/images/polissage.jpg"
                            : service.number === "04"
                              ? "/images/traitement-ceramique.jpg"
                              : service.number === "05"
                                ? "/images/renovation-optiques.jpg"
                                : "/images/recharge-climatisation.png"
                    }
                    alt={
                      service.number === "01"
                        ? "Nettoyage intérieur automobile"
                        : service.number === "02"
                          ? "Nettoyage extérieur automobile"
                          : service.number === "03"
                            ? "Polissage de carrosserie"
                            : service.number === "04"
                              ? "Traitement céramique de carrosserie"
                              : service.number === "05"
                                ? "Rénovation d'un optique automobile"
                                : "Recharge de climatisation automobile"
                    }
                    fill
                    sizes="(max-width: 700px) 90vw, 600px"
                    className="service-photo-image"
                  />
                  <span className="service-number">{service.number}</span>
                </div>

                <div className="service-content">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>

                  <a
                    href="/prestations"
                    className="service-more-button"
                    aria-label={`En savoir plus sur ${service.title}`}
                  >
                    En savoir plus
                  </a>
                </div>
              </article>
            ))}
          </div>

          <div className="home-navigation-buttons">
            <a href="/prestations" className="secondary-button">
              Toutes nos prestations
            </a>
            <a href="/tarifs" className="secondary-button">
              Consulter nos tarifs
            </a>
          </div>
        </div>
      </section>

      {/* NOS RÉALISATIONS */}

      <section className="realisations-home-section">
        <div className="container realisations-home-content">
          <div>
            <p className="eyebrow">LA QUALITÉ EN IMAGES</p>
            <h2>
              Nos dernières
              <br />
              <span>réalisations.</span>
            </h2>
            <p>
              Découvrez notre travail à travers des interventions réalisées
              à l'atelier, avec des comparatifs Avant / Après pour apprécier
              chaque transformation.
            </p>
          </div>

          <a href="/realisations" className="primary-button">
            Découvrir nos réalisations
            <span aria-hidden="true">↗</span>
          </a>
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
            Retrouvez Master Detailing au sein des locaux d'Universal
            Pare-Brise à Montélimar. Nous vous accueillons sur rendez-vous
            pour prendre soin de votre véhicule et réaliser vos prestations
            de préparation esthétique automobile.
          </p>

          <p className="atelier-address">
            9 avenue de la Feuillade
            <br />
            26200 Montélimar
          </p>

          <div className="atelier-actions">
            <a
              href="https://waze.com/ul?q=9%20avenue%20de%20la%20Feuillade%2C%2026200%20Mont%C3%A9limar&navigate=yes"
              target="_blank"
              rel="noopener noreferrer"
              className="secondary-button"
            >
              <LocationIcon />
              Venir à l'atelier
            </a>

            <a href="/reservation" className="primary-button">
              <CalendarIcon />
              Réserver
            </a>
          </div>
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
          <CalendarIcon />
          Réserver un rendez-vous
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
        <a href="/realisations">Nos réalisations</a>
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
