
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs | Master Detailing Montélimar",
  description:
    "Découvrez les tarifs des prestations Master Detailing à Montélimar : nettoyage intérieur, polissage, rénovation optiques, climatisation et plus encore.",
};

const bookingUrl =
  "https://detailpilot.com/master-detailing4009?step=0";

const interiorFormulas = [
  {
    name: "Master Essential",
    description:
      "L'essentiel pour retrouver un habitacle propre et soigné, sans pressing des sièges.",
    prices: [
      ["Citadine", "99 €"],
      ["Berline", "110 €"],
      ["SUV / Van", "125 €"],
    ],
    features: [
      "Aspiration complète de l'habitacle",
      "Nettoyage des tapis",
      "Dépoussiérage des plastiques",
      "Nettoyage des vitres",
      "Finitions soignées",
    ],
  },
  {
    name: "Master Plus",
    description:
      "Un nettoyage intérieur approfondi avec pressing des sièges et moquettes.",
    featured: true,
    prices: [
      ["Citadine", "119 €"],
      ["Berline", "140 €"],
      ["SUV / Van", "160 €"],
    ],
    features: [
      "Aspiration complète de l'habitacle",
      "Pressing des sièges",
      "Pressing des moquettes",
      "Dépoussiérage des plastiques",
      "Nettoyage des vitres",
      "Finitions soignées",
    ],
  },
  {
    name: "Master Ultimate",
    description:
      "Une remise au propre complète, intérieur et extérieur, avec une finition haut de gamme.",
    prices: [
      ["Citadine", "139 €"],
      ["Berline", "159 €"],
      ["SUV / Van", "180 €"],
    ],
    features: [
      "Nettoyage intérieur complet",
      "Pressing des sièges et moquettes",
      "Nettoyage des plastiques et détails",
      "Nettoyage extérieur complet",
      "Décontamination carrosserie",
      "Finitions haut de gamme",
      "Protection longue durée",
    ],
  },
];

const polishingFormulas = [
  {
    name: "Master Shine",
    description:
      "Correction légère en un passage pour raviver la brillance et corriger les défauts légers.",
    prices: [
      ["Citadine", "190 €"],
      ["Berline", "220 €"],
      ["SUV / Van", "250 €"],
    ],
    features: [
      "Préparation extérieure complète",
      "Polissage en 1 passe",
      "Ravivage de la teinte",
      "Cire de protection déperlante",
    ],
  },
  {
    name: "Master Glow",
    description:
      "Correction intermédiaire en deux passes pour corriger les rayures et les swirls.",
    featured: true,
    prices: [
      ["Citadine", "290 €"],
      ["Berline", "330 €"],
      ["SUV / Van", "380 €"],
    ],
    features: [
      "Préparation extérieure complète",
      "Polissage en 2 passes",
      "Correction des rayures et swirls",
      "Ravivage des reflets",
      "Cire de protection déperlante",
    ],
  },
  {
    name: "Master Lumina",
    description:
      "Correction avancée en trois étapes pour une finition brillante et un effet miroir profond.",
    prices: [
      ["Citadine", "450 €"],
      ["Berline", "515 €"],
      ["SUV / Van", "590 €"],
    ],
    features: [
      "Préparation extérieure complète",
      "Polissage en 3 étapes",
      "Correction poussée des défauts visuels",
      "Application céramique courte durée",
    ],
  },
];

function PriceList({
  prices,
}: {
  prices: string[][];
}) {
  return (
    <div className="tarif-price-list">
      {prices.map(([vehicle, price]) => (
        <div key={vehicle}>
          <span>{vehicle}</span>
          <strong>{price}</strong>
        </div>
      ))}
    </div>
  );
}

function FormulaCard({
  formula,
}: {
  formula: {
    name: string;
    description: string;
    prices: string[][];
    features: string[];
    featured?: boolean;
  };
}) {
  return (
    <article
      className={`tarif-card ${
        formula.featured ? "tarif-featured" : ""
      }`}
    >
      {formula.featured && (
        <span className="tarif-label">
          Formule recommandée
        </span>
      )}

      <h3>{formula.name}</h3>
      <p className="tarif-description">
        {formula.description}
      </p>

      <div className="tarif-price">
        {formula.prices[0][1]}
        <span> À partir de</span>
      </div>

      <PriceList prices={formula.prices} />

      <p className="tarif-note">
        Tarif indicatif selon le type de véhicule.
        Le prix varie selon son gabarit et son état.
      </p>

      <ul>
        {formula.features.map((feature) => (
          <li key={feature}>{feature}</li>
        ))}
      </ul>

      <Link
        href={bookingUrl}
        className="tarif-card-link"
        target="_blank"
      >
        Choisir cette formule ↗
      </Link>
    </article>
  );
}

export default function TarifsPage() {
  return (
    <main>
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand">
            <Image
              src="/images/logo-master-detailing.png"
              alt="Master Detailing"
              width={205}
              height={58}
              className="brand-logo"
              priority
            />
          </Link>

          <nav className="desktop-nav">
            <Link href="/">Accueil</Link>
            <Link href="/prestations">Prestations</Link>
            <Link href="/tarifs">Tarifs</Link>
            <Link href="/#atelier">Notre atelier</Link>
            <Link href="/#contact">Contact</Link>
          </nav>

          <Link
            href={bookingUrl}
            className="booking-button"
            target="_blank"
          >
            Réserver
          </Link>
        </div>
      </header>

      <section className="tarifs-hero">
        <div className="container">
          <span className="eyebrow">Nos formules</span>
          <h1>
            Le bon niveau de soin.
            <br />
            Au juste tarif.
          </h1>
          <p>
            Découvrez nos différentes formules de préparation
            esthétique automobile. Les tarifs sont indiqués
            selon la prestation et le type de véhicule.
          </p>
          <div className="tarifs-hero-actions">
            <Link
              href={bookingUrl}
              className="primary-button"
              target="_blank"
            >
              Réserver mon rendez-vous
            </Link>
            <Link href="/prestations" className="secondary-button">
              Découvrir nos prestations
            </Link>
          </div>
        </div>
      </section>

      <section className="tarifs-intro">
        <span className="eyebrow">Nos prestations</span>
        <h2>Des formules adaptées à votre véhicule.</h2>
        <p>
          Chaque véhicule est différent. Nos tarifs de base
          sont établis selon sa catégorie, son gabarit et
          l'état dans lequel il se trouve.
        </p>
      </section>

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              01 · Entretien de l'habitacle
            </span>
            <h2>Nettoyage intérieur.</h2>
            <p>
              Retrouvez un habitacle propre, confortable et
              agréable au quotidien.
            </p>
          </div>

          <div className="tarifs-cards">
            {interiorFormulas.map((formula) => (
              <FormulaCard
                key={formula.name}
                formula={formula}
              />
            ))}
          </div>

          <div className="tarif-simple-card">
            <span className="tarif-label">
              Nettoyage express
            </span>
            <h3>Master Chrono</h3>
            <p className="tarif-description">
              Un entretien intérieur express pour retrouver
              rapidement un habitacle propre.
            </p>
            <div className="tarif-price">
              75 € <span>Tarif unique</span>
            </div>
            <p>
              Aspiration complète, dépoussiérage des plastiques,
              nettoyage des vitres et finitions soignées.
            </p>
            <p className="tarif-note">
              Tous types de véhicules · Durée maximale : 1 h 30.
            </p>
            <Link href={bookingUrl} target="_blank">
              Réserver Master Chrono ↗
            </Link>
          </div>
        </div>
      </section>

      <section className="tarifs-section tarifs-dark-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              02 · Correction esthétique
            </span>
            <h2>Polissage carrosserie.</h2>
            <p>
              Travail de correction et de brillance pour révéler
              l'apparence de votre peinture.
            </p>
          </div>

          <div className="tarifs-cards">
            {polishingFormulas.map((formula) => (
              <FormulaCard
                key={formula.name}
                formula={formula}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              03 · Rénovation et protection
            </span>
            <h2>Rénovation optiques.</h2>
            <p>
              Retrouvez des phares plus transparents grâce
              à une intervention adaptée et une protection anti-UV.
            </p>
          </div>

          <div className="tarif-simple-card">
            <div className="tarif-simple-row">
              <div>
                <h3>Protection 1 an</h3>
                <p>Rénovation et protection anti-UV.</p>
              </div>
              <strong>50 € / paire</strong>
            </div>

            <div className="tarif-simple-row">
              <div>
                <h3>Protection 3 ans</h3>
                <p>
                  Rénovation avec protection céramique anti-UV.
                </p>
              </div>
              <strong>75 € / paire</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="tarifs-section tarifs-dark-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              04 · Traitement complémentaire
            </span>
            <h2>XPulse Water.</h2>
            <p>
              Un traitement déperlant pour améliorer
              l'évacuation de l'eau sur vos vitrages.
            </p>
          </div>

          <div className="tarif-simple-card">
            <div className="tarif-simple-row">
              <span>Pare-brise</span>
              <strong>25 €</strong>
            </div>
            <div className="tarif-simple-row">
              <span>Pare-brise + lunette arrière</span>
              <strong>35 €</strong>
            </div>
            <div className="tarif-simple-row">
              <span>Vitrage intégral</span>
              <strong>45 €</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              05 · Climatisation
            </span>
            <h2>Recharge climatisation.</h2>
            <p>
              Retrouvez le confort et la fraîcheur dans
              votre véhicule.
            </p>
          </div>

          <div className="tarif-simple-card">
            <div className="tarif-simple-row">
              <span>R134a · Ancien gaz</span>
              <strong>70 €</strong>
            </div>
            <div className="tarif-simple-row">
              <span>R1234yf · Nouveau gaz</span>
              <strong>100 €</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="tarifs-section tarifs-dark-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              06 · Déstickage
            </span>
            <h2>Retrait d'adhésifs.</h2>
            <p>
              Retirez vos adhésifs et éléments publicitaires
              avec une intervention adaptée à votre carrosserie.
            </p>
          </div>

          <div className="tarif-simple-card">
            <div className="tarif-simple-row">
              <span>Déstickage simple d'un élément</span>
              <strong>50 €</strong>
            </div>
            <div className="tarif-simple-row">
              <span>Déstickage avec polissage</span>
              <strong>100 €</strong>
            </div>
            <div className="tarif-simple-row">
              <span>Déstickage complet du véhicule</span>
              <strong>Sur devis</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="tarifs-section">
        <div className="container">
          <div className="tarifs-section-heading">
            <span className="eyebrow">
              07 · Suppléments
            </span>
            <h2>Les options.</h2>
            <p>
              Des compléments peuvent être nécessaires selon
              l'état du véhicule.
            </p>
          </div>

          <div className="tarif-simple-card">
            <div className="tarif-simple-row">
              <span>Présence de poils d'animaux</span>
              <strong>+10 € / 15 min</strong>
            </div>
            <div className="tarif-simple-row">
              <span>Véhicule très sale</span>
              <strong>+10 € / 15 min</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="tarifs-cta">
        <div className="container">
          <span className="eyebrow">
            Master Detailing · Montélimar
          </span>
          <h2>Votre véhicule mérite le meilleur.</h2>
          <p>
            Choisissez votre prestation et réservez directement
            votre rendez-vous en ligne.
          </p>

          <div className="tarifs-detaily">
            <Image
              src="/images/detaily.png"
              alt="Détaily, mascotte Master Detailing"
              width={340}
              height={340}
              className="detaily-image"
            />
          </div>

          <Link
            href={bookingUrl}
            className="primary-button"
            target="_blank"
          >
            Réserver mon rendez-vous
          </Link>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container">
          <Image
            src="/images/logo-master-detailing.png"
            alt="Master Detailing"
            width={190}
            height={65}
            className="footer-logo"
          />
          <p>
            Préparation esthétique automobile · Montélimar
            et ses alentours jusqu'à 50 km.
          </p>
          <p>
            9 avenue de la Feuillade, 26200 Montélimar
          </p>
          <div className="footer-links">
            <Link href="/">Accueil</Link>
            <Link href="/prestations">Prestations</Link>
            <Link href="/tarifs">Tarifs</Link>
          </div>
          <p className="footer-copy">
            © {new Date().getFullYear()} Master Detailing.
            Tous droits réservés.
          </p>
        </div>
      </footer>

      <div className="mobile-booking-bar">
        <Link href={bookingUrl} target="_blank">
          Réserver mon rendez-vous ↗
        </Link>
      </div>
    </main>
  );
}

