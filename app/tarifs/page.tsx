
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs | Nettoyage et detailing automobile à Montélimar",
  description:
    "Découvrez les tarifs Master Detailing à Montélimar : nettoyage intérieur, formules premium, polissage carrosserie, rénovation des optiques et traitement XPulse Water."
};

const interiorFormulas = [
  {
    name: "Master Essential",
    price: "99 €",
    description: "L'essentiel pour retrouver un habitacle propre et agréable.",
    features: [
      "Aspiration complète de l'habitacle",
      "Nettoyage des plastiques et surfaces",
      "Nettoyage des vitres intérieures",
      "Entretien général de l'habitacle"
    ]
  },
  {
    name: "Master Plus",
    price: "119 €",
    description: "Un nettoyage intérieur plus approfondi.",
    features: [
      "Prestations Master Essential",
      "Pressing des sièges",
      "Pressing des moquettes",
      "Nettoyage approfondi des surfaces"
    ],
    featured: true
  },
  {
    name: "Master Ultimate",
    price: "139 €",
    description: "Une remise au propre complète, intérieur et extérieur.",
    features: [
      "Nettoyage intérieur complet",
      "Nettoyage extérieur",
      "Finition soignée",
      "Habitacle et carrosserie entretenus"
    ]
  }
];

const polishingFormulas = [
  {
    name: "Master Glow",
    description: "Un regain de brillance pour votre carrosserie.",
    prices: [
      ["Citadine", "290 €"],
      ["Berline", "330 €"],
      ["SUV / Van", "380 €"]
    ]
  },
  {
    name: "Master Lumina",
    description: "Une correction plus poussée pour sublimer la peinture.",
    prices: [
      ["Citadine", "450 €"],
      ["Berline", "515 €"],
      ["SUV / Van", "590 €"]
    ],
    featured: true
  }
];

const opticsPrices = [
  {
    name: "Protection 1 an",
    description: "Rénovation et protection anti-UV.",
    price: "50 € / paire"
  },
  {
    name: "Protection 3 ans",
    description: "Rénovation avec protection céramique anti-UV.",
    price: "75 € / paire"
  }
];

const waterPrices = [
  { name: "Pare-brise", price: "25 €" },
  { name: "Pare-brise + lunette arrière", price: "35 €" },
  { name: "Vitrage intégral", price: "45 €" }
];

export default function TarifsPage() {
  return (
    <main className="tarifs-page">

      {/* HEADER */}

      <header className="site-header">
        <Link href="/" className="brand" aria-label="Accueil Master Detailing">
          <Image
            src="/images/logo-master-detailing.png"
            alt="Master Detailing"
            width={500}
            height={203}
            priority
            className="brand-logo"
          />
        </Link>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <Link href="/prestations">Prestations</Link>
          <Link href="/tarifs">Tarifs</Link>
          <Link href="/#atelier">Notre atelier</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <Link href="/reservation" className="header-booking">
          Réserver <span>↗</span>
        </Link>
      </header>

      {/* HERO */}

      <section className="tarifs-hero">
        <div className="container">
          <p className="eyebrow">MASTER DETAILING · MONTÉLIMAR</p>

          <h1>
            Nos tarifs
            <br />
            <span>et nos formules.</span>
          </h1>

          <p>
            Des prestations adaptées à votre véhicule, à son état
            et au résultat que vous souhaitez obtenir.
          </p>

          <div className="tarifs-hero-actions">
            <Link href="/reservation" className="primary-button">
              Réserver mon rendez-vous ↗
            </Link>

            <Link href="/prestations" className="secondary-button">
              Découvrir nos prestations ↓
            </Link>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="tarifs-intro container">
        <p className="eyebrow">NOS FORMULES</p>

        <h2>
          Le bon niveau de soin.
          <br />
          <span>Au juste tarif.</span>
        </h2>

        <p>
          Découvrez nos différentes formules de préparation esthétique
          automobile. Les tarifs sont indiqués selon la prestation
          et le type de véhicule.
        </p>
      </section>

      {/* NETTOYAGE INTÉRIEUR */}

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <p className="eyebrow">01 · ENTRETIEN DE L'HABITACLE</p>
            <h2>Nettoyage intérieur<span>.</span></h2>
            <p>
              Retrouvez un habitacle propre, confortable et agréable
              au quotidien.
            </p>
          </div>

          <div className="tarifs-cards">
            {interiorFormulas.map((formula) => (
              <article
                className={`tarif-card ${formula.featured ? "tarif-featured" : ""}`}
                key={formula.name}
              >
                {formula.featured && (
                  <span className="tarif-label">FORMULE APPROFONDIE</span>
                )}

                <h3>{formula.name}</h3>
                <p className="tarif-description">{formula.description}</p>

                <div className="tarif-price">
                  <strong>{formula.price}</strong>
                  <span>À partir de</span>
                </div>

                <ul>
                  {formula.features.map((feature) => (
                    <li key={feature}>
                      <span>✓</span> {feature}
                    </li>
                  ))}
                </ul>

                <Link href="/reservation" className="tarif-link">
                  Choisir cette formule ↗
                </Link>
              </article>
            ))}
          </div>

          <p className="tarif-note">
            Master Essential : tarif SUV 125 €. Le tarif peut varier
            selon le gabarit et l'état du véhicule.
          </p>
        </div>
      </section>

      {/* POLISSAGE */}

      <section className="tarifs-section tarifs-dark-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <p className="eyebrow">02 · CORRECTION ESTHÉTIQUE</p>
            <h2>Polissage carrosserie<span>.</span></h2>
            <p>
              Travail de correction et de brillance pour révéler
              l'apparence de votre peinture.
            </p>
          </div>

          <div className="tarifs-cards tarifs-two-cards">
            {polishingFormulas.map((formula) => (
              <article
                className={`tarif-card ${formula.featured ? "tarif-featured" : ""}`}
                key={formula.name}
              >
                {formula.featured && (
                  <span className="tarif-label">CORRECTION APPROFONDIE</span>
                )}

                <h3>{formula.name}</h3>
                <p className="tarif-description">{formula.description}</p>

                <div className="tarif-price-list">
                  {formula.prices.map(([vehicle, price]) => (
                    <div key={vehicle}>
                      <span>{vehicle}</span>
                      <strong>{price}</strong>
                    </div>
                  ))}
                </div>

                <Link href="/reservation" className="tarif-link">
                  Demander un rendez-vous ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* RÉNOVATION OPTIQUES */}

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <p className="eyebrow">03 · RÉNOVATION ET PROTECTION</p>
            <h2>Rénovation optiques<span>.</span></h2>
            <p>
              Retrouvez des phares plus transparents grâce à une
              intervention adaptée et une protection anti-UV.
            </p>
          </div>

          <div className="tarif-simple-card">
            {opticsPrices.map((item) => (
              <div className="tarif-simple-row" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                </div>
                <strong>{item.price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* XPULSE WATER */}

      <section className="tarifs-section tarifs-dark-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <p className="eyebrow">04 · TRAITEMENT COMPLÉMENTAIRE</p>
            <h2>XPulse Water<span>.</span></h2>
            <p>
              Un traitement déperlant pour améliorer l'évacuation
              de l'eau sur vos vitrages.
            </p>
          </div>

          <div className="tarif-simple-card">
            {waterPrices.map((item) => (
              <div className="tarif-simple-row" key={item.name}>
                <div>
                  <h3>{item.name}</h3>
                </div>
                <strong>{item.price}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPLÉMENTS */}

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <p className="eyebrow">05 · SUPPLÉMENTS</p>
            <h2>Les options<span>.</span></h2>
            <p>
              Des compléments peuvent être nécessaires selon
              l'état du véhicule.
            </p>
          </div>

          <div className="tarif-simple-card">
            <div className="tarif-simple-row">
              <div>
                <h3>Présence de poils d'animaux</h3>
                <p>Supplément par quart d'heure de travail.</p>
              </div>
              <strong>+10 €</strong>
            </div>

            <div className="tarif-simple-row">
              <div>
                <h3>Véhicule très sale</h3>
                <p>Supplément par quart d'heure de travail.</p>
              </div>
              <strong>+10 €</strong>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="tarifs-cta">
        <Image
          src="/images/detaily.png"
          alt="Détaily, mascotte Master Detailing"
          width={220}
          height={220}
          className="tarifs-detaily"
        />

        <p className="eyebrow">BESOIN D'UN CONSEIL ?</p>

        <h2>
          Votre véhicule mérite
          <br />
          <span>la bonne formule.</span>
        </h2>

        <p>
          Nous vous aidons à choisir la prestation adaptée
          à votre véhicule et à vos attentes.
        </p>

        <Link href="/reservation" className="primary-button">
          Prendre rendez-vous ↗
        </Link>
      </section>

      {/* FOOTER */}

      <footer className="site-footer">
        <Link href="/" aria-label="Retour à l'accueil">
          <Image
            src="/images/logo-master-detailing.png"
            alt="Master Detailing"
            width={400}
            height={162}
            className="footer-logo"
          />
        </Link>

        <p>© {new Date().getFullYear()} Master Detailing · Montélimar</p>

        <Link href="/">Accueil</Link>
      </footer>

      <Link href="/reservation" className="mobile-booking">
        Réserver mon rendez-vous <span>↗</span>
      </Link>
    </main>
  );
}
