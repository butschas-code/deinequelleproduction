import { site } from "@/data/site";
import styles from "./LocationsShowcase.module.css";

type LocationsShowcaseProps = {
  variant?: "both" | "luzern";
  theme?: "beige" | "sage" | "light";
  kicker?: string;
  title?: string;
  titleEmphasis?: string;
  lead?: string;
  id?: string;
};

type LocationItem = {
  id: string;
  title: string;
  venue: string;
  street: string;
  postalCode: string;
  locality: string;
  phone: string;
  phoneTel: string;
  mapsDirectionsUrl: string;
  transit: string;
  image: string | null;
  imageAlt: string;
  featured?: boolean;
};

function PinIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function LocationCard({ loc }: { loc: LocationItem }) {
  return (
    <article className={`${styles.card}${loc.featured ? ` ${styles.cardFeatured}` : ""}`}>
      <div className={styles.media}>
        {loc.image ? (
          <img
            src={loc.image}
            alt={loc.imageAlt}
            className={styles.image}
            loading="lazy"
          />
        ) : (
          <div className={styles.placeholder} role="img" aria-label={loc.imageAlt}>
            <PinIcon />
            <span className={styles.placeholderTitle}>Eingangsfoto folgt</span>
            <span className={styles.placeholderSub}>
              {loc.street}, {loc.postalCode} {loc.locality}
            </span>
          </div>
        )}
      </div>
      <div className={styles.body}>
        <p className={styles.tag}>{loc.title}</p>
        <h3 className={styles.venue}>{loc.venue}</h3>
        <address className={styles.address}>
          {loc.street}
          <br />
          {loc.postalCode} {loc.locality}
          <br />
          <a href={`tel:${loc.phoneTel}`} className={styles.phone}>
            {loc.phone}
          </a>
        </address>
        <p className={styles.transit}>{loc.transit}</p>
        <a
          href={loc.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.directions}
        >
          Route planen <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  );
}

export function LocationsShowcase({
  variant = "both",
  theme = "sage",
  kicker = variant === "luzern" ? "Standort Luzern" : "Standorte",
  title = variant === "luzern" ? "Sport-Kinesiologie" : "Zwei Standorte",
  titleEmphasis = variant === "luzern" ? "bei med&motion\nin Luzern" : "für dich da",
  lead =
    variant === "luzern"
      ? "Am Donnerstag bin ich in den Räumlichkeiten von med&motion Luzern für dich da. Von Montag bis Mittwoch finden die Termine in meiner Praxis in Adligenswil statt."
      : "Je nach Wochentag begleite ich dich in meiner Praxis in Adligenswil oder in den Räumlichkeiten von med&motion Luzern.",
  id = "standorte",
}: LocationsShowcaseProps) {
  const items: LocationItem[] =
    variant === "luzern"
      ? [
          { ...site.locations.luzern, featured: true },
          { ...site.locations.adligenswil },
        ]
      : [
          { ...site.locations.adligenswil },
          { ...site.locations.luzern },
        ];

  return (
    <section id={id} className={styles.section} data-theme={theme}>
      <div className={styles.wrap}>
        <div className={styles.head}>
          <p className={styles.kicker}>{kicker}</p>
          <h2 className={styles.heading}>
            {title}{" "}
            {titleEmphasis ? (
              <em>
                {titleEmphasis.split("\n").map((line, index) => (
                  <span key={line}>
                    {index > 0 ? <br /> : null}
                    {line}
                  </span>
                ))}
              </em>
            ) : null}
          </h2>
          {lead ? <p className={styles.lead}>{lead}</p> : null}
        </div>
        <div className={styles.grid}>
          {items.map((loc) => (
            <LocationCard key={loc.id} loc={loc} />
          ))}
        </div>
      </div>
    </section>
  );
}
