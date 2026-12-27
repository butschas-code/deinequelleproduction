import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { DesignChromePortal } from "@/components/deinequelle/DesignChromePortal";
import { DesignFooter, DesignNav, Hero } from "@/components/deinequelle/DesignPage";
import { LocationsShowcase } from "@/components/locations/LocationsShowcase";
import type { DesignPageData } from "@/data/deinequelleDesignPages";
import { site } from "@/data/site";
export const metadata: Metadata = {
  title: "Kontakt · Lass uns ins Gespräch kommen",
  description:
    "Kontakt zu DeineQuelle in Adligenswil und Luzern (med&motion): Termin buchen, E-Mail senden, anrufen, WhatsApp schreiben oder Kontaktformular nutzen.",
};

const contactHero: DesignPageData = {
  slug: "/kontakt",
  eyebrow: "Kontakt",
  title: "Lass uns ins Gespräch",
  titleEmphasis: "kommen.",
  intro:
    "Für Kinesiologie, Kinderwunschbegleitung und Yoga erreichst du mich per Formular, E-Mail, Telefon oder WhatsApp/SMS.",
  heroImage: "/images/hero/home-hero-new.webp",
  heroAlt: "Landschaftsstimmung wie auf der Startseite",
  heroObjectPosition: "center center",
  heroObjectPositionMobile: "68% 20%",
  heroReadableText: true,
  heroActions: {
    primary: {
      label: "Formular öffnen",
      href: "#kontaktformular",
    },
  },
  finalCta: {
    title: "Kontakt",
    emphasis: "aufnehmen",
    body: "",
    primaryLabel: "Formular öffnen",
    primaryHref: "#kontaktformular",
  },
  sections: [],
};

const contactOptions = [
  {
    title: "Kinesiologie & Kinderwunsch",
    body: "Du kannst direkt online buchen, mir eine E-Mail senden, das Formular nutzen oder telefonisch beziehungsweise per WhatsApp/SMS Kontakt aufnehmen.",
    actions: [
      { label: "Online buchen", href: site.bookingUrl, external: true },
      { label: "WhatsApp", href: site.whatsappUrl, external: true },
      { label: "E-Mail senden", href: `mailto:${site.email}` },
      { label: "Anrufen", href: `tel:${site.phoneTel}` },
    ],
  },
  {
    title: "Yoga",
    body: "Für Yogakurse, freie Plätze, Online-Teilnahme, Privatlektionen oder Firmenworkshops melde dich bitte per E-Mail, Formular, Telefon oder WhatsApp/SMS.",
    actions: [
      { label: "WhatsApp", href: site.whatsappUrl, external: true },
      { label: "E-Mail senden", href: `mailto:${site.email}` },
      { label: "Anrufen", href: `tel:${site.phoneTel}` },
    ],
  },
] as const;

export default function KontaktPage() {
  return (
    <>
      <DesignChromePortal>
        <DesignNav />
      </DesignChromePortal>
      <main className="deinequelle-design-page">
        <Hero page={contactHero} />

        <section id="kontaktformular" className="dq-contact-section">
          <div className="wrap">
            <div className="dq-contact-grid">
              <div className="dq-contact-aside reveal">
                <p className="dq-kicker">So erreichst du mich</p>
                <h2>Wähle den Weg, der für dich am einfachsten ist.</h2>
                <div className="dq-contact-cards">
                  {contactOptions.map((option, index) => (
                    <article key={option.title} className={`dq-contact-card reveal d${Math.min(index + 1, 3)}`}>
                      <h3>{option.title}</h3>
                      <p>{option.body}</p>
                      <div className="dq-contact-actions">
                        {option.actions.map((action) => (
                          <a
                            key={action.label}
                            href={action.href}
                            target={"external" in action && action.external ? "_blank" : undefined}
                            rel={"external" in action && action.external ? "noopener noreferrer" : undefined}
                          >
                            {action.label}
                          </a>
                        ))}
                      </div>
                    </article>
                  ))}
                </div>
                <div className="dq-contact-addresses">
                  <address className="dq-contact-address">
                    <strong>{site.locations.adligenswil.title}</strong>
                    <br />
                    {site.locations.adligenswil.venue}
                    <br />
                    {site.locations.adligenswil.street}
                    <br />
                    {site.locations.adligenswil.postalCode} {site.locations.adligenswil.locality}
                    <br />
                    <a href={`tel:${site.locations.adligenswil.phoneTel}`}>{site.locations.adligenswil.phone}</a>
                  </address>
                  <address className="dq-contact-address">
                    <strong>{site.locations.luzern.title}</strong>
                    <br />
                    {site.locations.luzern.venue}
                    <br />
                    {site.locations.luzern.street}
                    <br />
                    {site.locations.luzern.postalCode} {site.locations.luzern.locality}
                    <br />
                    <a href={`tel:${site.locations.luzern.phoneTel}`}>{site.locations.luzern.phone}</a>
                    <br />
                    <a href={`mailto:${site.email}`}>{site.email}</a>
                  </address>
                </div>
              </div>

              <div className="reveal d1">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>

        <LocationsShowcase theme="sage" />

        <DesignFooter />
      </main>
    </>
  );
}
