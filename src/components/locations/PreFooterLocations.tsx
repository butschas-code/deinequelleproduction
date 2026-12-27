import Link from "next/link";
import { site } from "@/data/site";
import styles from "./PreFooterLocations.module.css";

type PreFooterLocation = {
  id: string;
  label: string;
  days: string;
  daysLong: string;
  venue: string;
  street: string;
  postalCode: string;
  locality: string;
  phone: string;
  phoneTel: string;
  transit: string;
  mapsDirectionsUrl: string;
  mapsEmbedUrl: string;
  image: string | null;
  imageAlt: string;
};

function PinIcon() {
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 1 1 13 0C18.5 15.4 12 21 12 21Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <circle cx="12" cy="10.5" r="2.2" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

function PreFooterLocationCard({ loc }: { loc: PreFooterLocation }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardHead}>
        <div className={styles.cardTitleGroup}>
          <span className={styles.daysBadge}>{loc.daysLong} ({loc.days})</span>
          <h3 className={styles.label}>{loc.label}</h3>
          <p className={styles.venue}>{loc.venue}</p>
        </div>
        <a
          href={loc.mapsDirectionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.directions}
        >
          Route <span aria-hidden="true">↗</span>
        </a>
      </div>

      <address className={styles.address}>
        <span>{loc.street}, {loc.postalCode} {loc.locality}</span>
        <span className={styles.dot} aria-hidden="true">·</span>
        <a href={`tel:${loc.phoneTel}`} className={styles.phone}>
          {loc.phone}
        </a>
      </address>

      <p className={styles.transit}>{loc.transit}</p>

      <div className={styles.mediaGrid}>
        <div className={styles.mediaSlot}>
          {loc.image ? (
            <img
              src={loc.image}
              alt={loc.imageAlt}
              className={styles.photo}
              loading="lazy"
            />
          ) : (
            <div className={styles.placeholder} role="img" aria-label={loc.imageAlt}>
              <PinIcon />
              <span className={styles.placeholderTitle}>Eingangsfoto folgt</span>
            </div>
          )}
        </div>
        <div className={styles.mediaSlot}>
          <iframe
            title={`Karte: ${loc.venue}, ${loc.locality}`}
            src={loc.mapsEmbedUrl}
            className={styles.map}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </article>
  );
}

export function PreFooterLocations() {
  const locations: PreFooterLocation[] = [
    site.locations.adligenswil,
    site.locations.luzern,
  ];

  return (
    <section
      id="kontakt-standorte"
      className={styles.band}
      aria-labelledby="prefooter-locations-heading"
    >
      <div className={styles.wrap}>
        <div className={styles.header}>
          <div className={styles.headerCopy}>
            <p className={styles.kicker}>Kontakt &amp; Standorte</p>
            <h2 id="prefooter-locations-heading" className={styles.heading}>
              DeineQuelle
              <br />
              <em>in Adligenswil &amp; Luzern</em>
            </h2>
          </div>

          <div className={styles.contactStrip}>
            <div className={styles.contactLinks}>
              <a href={`mailto:${site.email}`} className={styles.contactLink}>
                {site.email}
              </a>
            </div>
            <div className={styles.contactActions}>
              <Link href="/kontakt" className={styles.actionSecondary}>
                Kontakt
              </Link>
              <a
                href={site.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actionSecondary}
              >
                WhatsApp <span aria-hidden="true">↗</span>
              </a>
              <a
                href={site.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.actionPrimary}
              >
                Termin buchen <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.grid}>
          {locations.map((loc) => (
            <PreFooterLocationCard key={loc.id} loc={loc} />
          ))}
        </div>
      </div>
    </section>
  );
}
