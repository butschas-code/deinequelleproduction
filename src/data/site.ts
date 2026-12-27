export const site = {
  name: "DEINE QUELLE",
  tagline: "Mehr Leben",
  logo: {
    src: "/images/brand/final-logo-horizontal.webp",
    width: 500,
    height: 275,
  },
  logoCompact: {
    src: "/images/brand/final-logo-horizontal.webp",
    width: 500,
    height: 275,
  },
  practitioner: "Claudia Dimmler",
  description:
    "Komplementärtherapie Methode Kinesiologie und Hatha Yoga mit Pratyahara-Meditation in Adligenswil.",
  url: "https://deinequelle.com",
  email: "info@deinequelle.com",
  emailAlt: "claudia@deinequelle.com",
  phone: "076 413 80 50",
  phoneIntl: "+41 76 413 80 50",
  phoneTel: "+41764138050",
  whatsappUrl: "https://wa.me/41764138050",
  address: {
    street: "Meggerstrasse 4a",
    postalCode: "6043",
    locality: "Adligenswil",
    country: "CH",
    countryName: "Schweiz",
    formatted: "Meggerstrasse 4a, 6043 Adligenswil",
  },
  locations: {
    adligenswil: {
      id: "adligenswil",
      label: "Standort Adligenswil",
      days: "Mo/Di/Mi",
      daysLong: "Montag, Dienstag & Mittwoch",
      title: "Standort Adligenswil (Mo/Di/Mi)",
      venue: "DeineQuelle · Claudia Dimmler",
      street: "Meggerstrasse 4a",
      postalCode: "6043",
      locality: "Adligenswil",
      country: "CH",
      formatted: "Meggerstrasse 4a, 6043 Adligenswil",
      phone: "076 413 80 50",
      phoneTel: "+41764138050",
      mapsDirectionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=Meggerstrasse+4a,+6043+Adligenswil,+Schweiz",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=Meggerstrasse%204a%2C%206043%20Adligenswil%2C%20Schweiz&t=m&z=14&output=embed&iwloc=near",
      transit: "Parkplätze vorhanden · Postauto Nr. 73 (Haltestelle Sagi)",
      image: null as string | null,
      imageAlt: "Eingang Praxis DeineQuelle, Meggerstrasse 4a, 6043 Adligenswil",
    },
    luzern: {
      id: "luzern",
      label: "Standort Luzern",
      days: "Do",
      daysLong: "Donnerstag",
      title: "Standort Luzern (Do)",
      venue: "med&motion Luzern",
      street: "Würzenbachstrasse 21",
      postalCode: "6006",
      locality: "Luzern",
      country: "CH",
      formatted: "Würzenbachstrasse 21, med&motion Luzern, 6006 Luzern",
      phone: "076 413 80 50",
      phoneTel: "+41764138050",
      mapsDirectionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=W%C3%BCrzenbachstrasse+21,+6006+Luzern,+Schweiz",
      mapsEmbedUrl:
        "https://maps.google.com/maps?q=W%C3%BCrzenbachstrasse%2021%2C%206006%20Luzern%2C%20Schweiz&t=m&z=14&output=embed&iwloc=near",
      transit: "In den Räumlichkeiten von med&motion Luzern",
      image: "/images/locations/luzern-med-motion-eingang.webp",
      imageAlt: "Eingang med&motion Luzern, Würzenbachstrasse 21, 6006 Luzern",
    },
  },
  geo: {
    latitude: 47.0701337,
    longitude: 8.378076,
  },
  bookingUrl: "https://booking.masuyo.ch/dimmler",
  infoConversationHref: "#infogespraech",
  mapsEmbedUrl:
    "https://maps.google.com/maps?q=Meggerstrasse%204a%2C%206043%20Adligenswil%2C%20Schweiz&t=m&z=14&output=embed&iwloc=near",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Meggerstrasse+4a,+6043+Adligenswil,+Schweiz",
  /** Optional: Google Place ID — eintragen sobald bekannt für präzisere Maps-Links */
  googlePlaceId: "" as string,
  transit:
    "Der Yogaraum/Die Praxis ist in Adligenswil gut erreichbar mit den ÖV (Postauto Nr. 73, Haltestelle Sagi, Adligenswil). Kostenlose Parkplätze sind vorhanden.",
  contactChannels:
    "Ich freue mich auf deine telefonische Kontaktaufnahme oder über die Möglichkeit des Online-Anmeldetools (ausschliesslich für kinesiologische Termine), WhatsApp/SMS oder E-Mail.",
  /** Google Analytics Measurement ID */
  googleAnalyticsId: "G-91WWD2TPSD",
  responseExpectation:
    "Kontaktanfragen werden in der Regel innerhalb von 1–2 Werktagen beantwortet.",
} as const;
