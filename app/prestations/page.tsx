
import Image from "next/image";
import Link from "next/link";

const prestations = [
  {
    number: "01",
    title: "Nettoyage intérieur",
    subtitle: "Retrouver un habitacle propre et agréable.",
    description:
      "Un nettoyage approfondi de l'habitacle pour éliminer les salissures, raviver les surfaces et retrouver un environnement propre et confortable.",
    steps: [
      "Aspiration complète de l'habitacle",
      "Nettoyage des plastiques et surfaces",
      "Nettoyage des vitres intérieures",
      "Nettoyage des sièges et moquettes selon la formule"
    ],
    benefits: "Propreté, confort et fraîcheur au quotidien."
  },
  {
    number: "02",
    title: "Nettoyage extérieur",
    subtitle: "Révéler l'éclat de votre carrosserie.",
    description:
      "Un lavage minutieux réalisé avec des produits et techniques adaptés aux surfaces de votre véhicule, dans le respect de sa finition.",
    steps: [
      "Prélavage et préparation",
      "Lavage minutieux de la carrosserie",
      "Nettoyage des jantes et pneumatiques",
      "Séchage et finitions"
    ],
    benefits: "Une carrosserie propre et une finition soignée."
  },
  {
    number: "03",
    title: "Polissage",
    subtitle: "Redonner de la profondeur à la peinture.",
    description:
      "Le polissage permet de corriger une partie des défauts visuels présents sur le vernis et de retrouver une brillance plus intense.",
    steps: [
      "Inspection de la carrosserie",
      "Préparation et décontamination",
      "Correction mécanique adaptée",
      "Finition et protection selon la prestation"
    ],
    benefits: "Une peinture plus brillante et des défauts visuels atténués."
  },
  {
    number: "04",
    title: "Céramique",
    subtitle: "Protéger durablement votre véhicule.",
    description:
      "Une protection appliquée sur les surfaces préparées afin de faciliter l'entretien et de préserver l'aspect esthétique du véhicule.",
    steps: [
      "Nettoyage approfondi",
      "Préparation des surfaces",
      "Correction si nécessaire et prévue",
      "Application de la protection céramique"
    ],
    benefits: "Une protection durable et un entretien facilité."
  },
  {
    number: "05",
    title: "Rénovation optiques",
    subtitle: "Retrouver des phares plus transparents.",
    description:
      "Une rénovation des optiques ternis ou jaunis par le temps, réalisée par ponçage, polissage et protection adaptée.",
    steps: [
      "Évaluation de l'état des optiques",
      "Ponçage progressif",
      "Polissage et finition",
      "Protection anti-UV selon la formule"
    ],
    benefits: "Des optiques plus nets et une meilleure présentation du véhicule."
  }
];

export default function PrestationsPage() {
  return (
    <main className="prestations-page">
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

        <nav className="desktop-nav">
          <Link href="/prestations">Prestations</Link>
          <Link href="/tarifs">Tarifs</Link>
          <Link href="/#atelier">Notre atelier</Link>
          <Link href="/#contact">Contact</Link>
        </nav>

        <Link href="/reservation" className="header-booking">
          Réserver <span>↗</span>
        </Link>
      </header>

      <section className="prestations-hero">
        <div className="container">
          <p className="eyebrow">
            MASTER DETAILING · MONTÉLIMAR
          </p>

          <h1>
            Nos prestations
            <br />
            <span>de detailing.</span>
          </h1>

          <p>
            Nettoyage, rénovation et protection automobile.
            Découvrez nos méthodes de travail et nos solutions
            pour prendre soin de votre véhicule.
          </p>

          <div className="prestations-hero-actions">
            <Link href="/reservation" className="primary-button">
              Prendre rendez-vous ↗
            </Link>
            <Link href="/tarifs" className="secondary-button">
              Découvrir nos tarifs ↓
            </Link>
          </div>
        </div>
      </section>

      <section className="prestations-intro container">
        <p className="eyebrow">LE SOIN DU DÉTAIL</p>
        <h2>
          Chaque véhicule est différent.
          <br />
          <span>Notre travail aussi.</span>
        </h2>
        <p>
          Nous adaptons nos méthodes à l'état de votre véhicule,
          à ses matériaux et au résultat recherché. Notre objectif :
          réaliser une préparation esthétique soignée, avec une
          attention particulière portée à chaque détail.
        </p>
      </section>

      <section className="prestations-list">
        {prestations.map((prestation, index) => (
          <article
            className="prestation-detail container"
            key={prestation.number}
            id={`prestation-${prestation.number}`}
          >
            <div className="prestation-visual">
              <span className="prestation-visual-number">
                {prestation.number}
              </span>
              <span className="prestation-visual-label">
                MASTER DETAILING
              </span>
              <div className="prestation-visual-glow" />
            </div>

            <div className="prestation-information">
              <p className="eyebrow">
                PRESTATION {prestation.number}
              </p>

              <h2>{prestation.title}</h2>
              <h3>{prestation.subtitle}</h3>

              <p className="prestation-description">
                {prestation.description}
              </p>

              <h4>Les étapes de notre intervention</h4>

              <ul>
                {prestation.steps.map((step) => (
                  <li key={step}>
                    <span>✓</span>
                    {step}
                  </li>
                ))}
              </ul>

              <div className="prestation-benefit">
                <span>LE RÉSULTAT</span>
                <p>{prestation.benefits}</p>
              </div>

              <Link href="/tarifs" className="secondary-button">
                Voir les formules et tarifs ↗
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="detailing-method">
        <div className="container">
          <p className="eyebrow">NOTRE ENGAGEMENT</p>
          <h2>
            Le détail fait
            <br />
            <span>toute la différence.</span>
          </h2>
          <p>
            Chaque intervention commence par une évaluation du véhicule.
            Nous choisissons ensuite les méthodes et les produits adaptés
            pour obtenir un résultat cohérent avec vos attentes.
          </p>
        </div>
      </section>

      <section className="prestations-cta">
        <div className="container">
          <div className="prestations-cta-mascot">
            <Image
              src="/images/detaily.png"
              alt="Détaily, mascotte Master Detailing"
              width={400}
              height={400}
            />
          </div>

          <p className="eyebrow">BESOIN D'UN CONSEIL ?</p>
          <h2>
            Parlons de votre
            <br />
            <span>véhicule.</span>
          </h2>
          <p>
            Nous vous aidons à choisir la prestation adaptée
            à son état et à vos attentes.
          </p>

          <Link href="/reservation" className="primary-button">
            Prendre rendez-vous ↗
          </Link>
        </div>
      </section>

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

        <p>
          © {new Date().getFullYear()} Master Detailing · Montélimar
        </p>

        <Link href="/">Accueil</Link>
      </footer>

      <Link href="/reservation" className="mobile-booking">
        Réserver mon rendez-vous <span>↗</span>
      </Link>
    </main>
  );
}
