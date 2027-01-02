import Image, { getImageProps } from "next/image";
import { portraitHero } from "@/data/portraitHero";
import { site } from "@/data/site";
import styles from "./PortraitHero.module.css";

function Arrow() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 19 19 5M5 5h14v14" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function PortraitHero({ cover = false }: { cover?: boolean }) {
  const { props: desktop } = getImageProps({
    src: "/images/hero/claudia-dimmler-portrait-desktop.webp",
    width: 1122,
    height: 1402,
    unoptimized: true,
    alt: portraitHero.imageAlt,
    sizes: "(min-width: 1600px) 640px, 45vw",
  });
  const { props: mobile } = getImageProps({
    src: "/images/hero/claudia-dimmler-portrait-mobile.webp",
    width: 1536,
    height: 1024,
    unoptimized: true,
    alt: portraitHero.imageAlt,
    sizes: "100vw",
  });

  return (
    <section className={styles.hero} aria-labelledby="portrait-hero-title">
      <div className={styles.inner}>
        <figure className={styles.portrait}>
          {cover ? (
            <div className={styles.coverPhoto} role="img" aria-label={portraitHero.imageAlt} />
          ) : (
            <div className={styles.photo}>
              <picture>
                <source media="(max-width: 767px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />
                {/* Art direction: the browser downloads only the matching portrait. */}
                <img {...desktop} className={styles.image} loading="eager" fetchPriority="high" alt={portraitHero.imageAlt} />
              </picture>
            </div>
          )}
          <figcaption className={styles.signature}>
            {cover ? (
              <>
                <Image
                  className={styles.signatureImage}
                  src="/images/hero/claudia-dimmler-signature.svg"
                  alt={portraitHero.practitioner}
                  width={412}
                  height={79}
                  loading="eager"
                  unoptimized
                />
                <p className={styles.credential}>{portraitHero.credential}</p>
              </>
            ) : (
              <>
                <p className={styles.name}>{portraitHero.practitioner}</p>
                <p className={styles.location}>{portraitHero.location}</p>
              </>
            )}
          </figcaption>
        </figure>
        <div className={styles.content}>
          <div className={styles.locations} aria-label="Praxisstandorte">
            <div className={styles.locationItem}>
              <p className={styles.locationHeading}>
                <strong>{site.locations.adligenswil.label}</strong>{" "}
                <span className={styles.locationDays}>({site.locations.adligenswil.days})</span>
              </p>
              <p className={styles.locationDetail}>
                <span className={styles.locationNoWrap}>{site.locations.adligenswil.street},</span>{" "}
                <span className={styles.locationNoWrap}>
                  {site.locations.adligenswil.postalCode} {site.locations.adligenswil.locality}
                </span>
                <span className={styles.locationSep} aria-hidden="true"> · </span>
                <a href={`tel:${site.locations.adligenswil.phoneTel}`} className={styles.locationPhone}>
                  {site.locations.adligenswil.phone}
                </a>
              </p>
            </div>
            <div className={styles.locationItem}>
              <p className={styles.locationHeading}>
                <strong>{site.locations.luzern.label}</strong>{" "}
                <span className={styles.locationDays}>({site.locations.luzern.days})</span>
              </p>
              <p className={styles.locationDetail}>
                <span className={styles.locationNoWrap}>{site.locations.luzern.street},</span>{" "}
                <span className={styles.locationNoWrap}>{site.locations.luzern.venue},</span>{" "}
                <span className={styles.locationNoWrap}>
                  {site.locations.luzern.postalCode} {site.locations.luzern.locality}
                </span>
                <span className={styles.locationSep} aria-hidden="true"> · </span>
                <a href={`tel:${site.locations.luzern.phoneTel}`} className={styles.locationPhone}>
                  {site.locations.luzern.phone}
                </a>
              </p>
            </div>
          </div>
          <h1 id="portrait-hero-title" className={`hero-h1 ${styles.title}`}>
            <span>{portraitHero.titleOpening}</span>
            <em>{portraitHero.titleContinuation[0]}<br />{portraitHero.titleContinuation[1]}</em>
          </h1>
          <p className={`hero-sub ${styles.lead}`}>{portraitHero.lead}</p>
          <div className={styles.actions}>
            <button type="button" data-info-conversation aria-haspopup="dialog" className="btn-primary">
              {portraitHero.primaryAction}<span className="btn-pi"><Arrow /></span>
            </button>
            <a href={site.whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-whatsapp">
              <svg viewBox="0 0 24 24" fill="none" className="btn-whatsapp-icon" aria-hidden="true">
                <path d="M20.5 11.7a8.5 8.5 0 0 1-12.6 7.5L3 20.5l1.3-4.7a8.5 8.5 0 1 1 16.2-4.1Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M8 7.5c0 4.5 4 8 8 8l1-2.2-2.7-1.2-1.1 1.1a8.2 8.2 0 0 1-3.2-3.1l1-1.2L9.8 6.5 8 7.5Z" fill="currentColor" />
              </svg>
              <span className="btn-whatsapp-copy">
                <span className="btn-whatsapp-label">Fragen direkt per WhatsApp</span>
                <span className="btn-whatsapp-phone">{site.phoneIntl}</span>
              </span>
              <span className="btn-pi"><Arrow /></span>
            </a>
            <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">
              Online Termin buchen<span className="btn-pi"><Arrow /></span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PortraitHeroIntro() {
  return (
    <section id="erklaert" className={`erkl-sage ${styles.coverIntro}`}>
      <div className="erkl-inner">
        <blockquote className="erkl-quote">
          „Dein Körper zeigt, wenn etwas aus dem Gleichgewicht ist.“
        </blockquote>
        <p className="erkl-body">
          Überbelastung, Dauerstress, unverarbeitete Erlebnisse, unterdrückte Gefühle und
          herausfordernde Lebenssituationen können viel Energie kosten und das innere
          Gleichgewicht beeinträchtigen.
        </p>
        <p className="erkl-body">
          Kinesiologie unterstützt mit einer körper- und
          prozesszentrierten Arbeitsweise in Kombination mit dem Gespräch dabei, die
          Selbstregulation zu stärken.
        </p>
        <p className="erkl-body">
          Yoga ergänzt diesen Weg, indem es Körper, Atem und
          Lebensenergie in Einklang bringt und so Ruhe, Balance und Wohlbefinden fördert.
          Gemeinsam schaffen sie Raum für mehr Gesundheit, innere Balance und neue
          Lebensenergie.
        </p>
      </div>
    </section>
  );
}
