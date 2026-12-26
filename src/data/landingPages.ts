import type { LandingFaqItem, LandingProfileData, LandingStepItem, TopicLandingData } from "@/components/landing";
import { portraitHero } from "@/data/portraitHero";
import { site } from "@/data/site";

export const sharedConversationSteps: LandingStepItem[] = [
  {
    title: "Kostenfreies Infogespräch",
    text: "Das Gespräch dauert 30 Minuten und ist unverbindlich. Schreib mir per WhatsApp oder frage über das Formular einen Kalenderlink an.",
  },
  {
    title: "Passt Kinesiologie zu dir?",
    text: "Wir finden gemeinsam heraus, ob du Kinesiologie ausprobieren möchtest. Wenn es für dich passt, kannst du deine erste Sitzung buchen.",
  },
  {
    title: "Dich und deinen Körper besser verstehen",
    text: "Mit der ersten Sitzung kannst du beginnen, die Signale deines Körpers bewusster wahrzunehmen und einen neuen Umgang mit dir selbst zu finden.",
  },
];

export const sharedClaudiaProfile: LandingProfileData = {
  heading: "Hallo, ich bin Claudia Dimmler",
  bio: "Als eidg. dipl. Komplementärtherapeutin in Kinesiologie begleite ich Menschen dabei, neue Wege zu mehr Wohlbefinden und innerer Balance zu finden.",
  desktopImage: "/images/hero/claudia-dimmler-kinesiologie-yoga-adligenswil-desktop.webp",
  mobileImage: "/images/hero/claudia-dimmler-portraet-adligenswil-mobil.webp",
  imageAlt: portraitHero.imageAlt,
  credentials: [
    {
      label: "Eidgenössisches Diplom",
      value: "Komplementärtherapie, Methode Kinesiologie",
    },
    {
      label: "EMR-zertifiziert",
      value: "Je nach Police kann deine Zusatzversicherung einen Teil der Sitzungskosten übernehmen.",
    },
    {
      label: "Praxis DeineQuelle",
      value: `${site.address.formatted} bei Luzern. Parkplätze vor Ort.`,
    },
  ],
};

export const sharedFaqItems: LandingFaqItem[] = [
  {
    question: "Wie lange dauert eine Sitzung?",
    answer: "Die erste kinesiologische Sitzung dauert rund 90 Minuten. Für Folgesitzungen sind in der Regel 60 bis 75 Minuten vorgesehen.",
  },
  {
    question: "Was kostet eine kinesiologische Sitzung?",
    answer: "Das Infogespräch ist kostenlos. Bei einer kinesiologischen Sitzung richten sich die Kosten nach der Dauer. Den aktuellen Tarif kannst du vor der Buchung im Infogespräch oder per WhatsApp erfragen.",
  },
  {
    question: "Beteiligt sich die Krankenkasse an den Kosten?",
    answer: "Wenn deine Zusatzversicherung Kinesiologie abdeckt, kann sie sich an den Kosten beteiligen. Ich bin für Kinesiologie EMR-zertifiziert. Frag vor deiner ersten Sitzung bei deiner Versicherung nach, ob sie Sitzungen bei mir anerkennt und welchen Betrag sie übernimmt.",
  },
  {
    question: "Wo ist die Praxis und wie komme ich hin?",
    answer: `Du findest meine Praxis an der ${site.address.street} in ${site.address.postalCode} ${site.address.locality} bei Luzern. Es gibt kostenlose Parkplätze vor Ort. Mit dem Postauto Nr. 73 erreichst du die Haltestelle Adligenswil, Sagi.`,
    link: { href: site.mapsDirectionsUrl, label: "Route zur Praxis öffnen" },
  },
];

const sharedHeroContactHeading = "Dein erster Schritt";
const sharedHeroContactDescription =
  "Im kostenlosen, unverbindlichen Infogespräch klären wir gemeinsam, ob Kinesiologie zu dir passt. Das Gespräch dauert 30 Minuten.";

export const schlafproblemeLanding: TopicLandingData = {
  id: "schlafprobleme",
  canonicalPath: "/schlafprobleme",
  theme: "sage",
  contactTopic: "Kinesiologie",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch vereinbaren.",
  hero: {
    eyebrow: "ADLIGENSWIL BEI LUZERN",
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Schlafproblemen",
    lead: [
      "Du schläfst schlecht ein, wachst nachts auf oder fühlst dich morgens wie gerädert?",
      "Vielleicht hast du schon einiges ausprobiert und liegst trotzdem immer wieder wach.",
      "Deine Gedanken kreisen weiter.",
    ],
    contactHeading: sharedHeroContactHeading,
    contactDescription: sharedHeroContactDescription,
    image: {
      src: "/images/layout images/schlafprobleme-ruhiger-schlaf.webp",
      alt: "Entspannt schlafende Frau in heller Leinenbettwäsche bei ruhigem Morgenlicht",
      objectPosition: "58% 45%",
      objectPositionMobile: "56% 42%",
    },
  },
  approach: {
    triedHeading: "Schon versucht?",
    triedItems: ["Schlaftee", "Baldrian", "Melatonin", "Atem- und Entspannungsübungen"],
    triedClosing: "Vielleicht möchtest du auf Schlafmittel verzichten.",
    approachHeading: "Wie ich dich bei Schlafproblemen begleite",
    approachText:
      "Wir schauen gemeinsam, wann du schlecht schläfst und was dich in diesen Momenten beschäftigt. In der Sitzung verbinde ich das Gespräch mit kinesiologischen Techniken und sanfter Körperarbeit.",
  },
  conversationSteps: sharedConversationSteps,
  method: {
    steps: [
      {
        title: "Gespräch",
        text: "Du erzählst, wie du schläfst und was dich gerade beschäftigt.",
      },
      {
        title: "Muskeltest",
        text: "Ich achte darauf, wie deine Muskeln reagieren, und beziehe diese Rückmeldung in die Sitzung ein.",
      },
      {
        title: "Individuelle Methoden",
        text: "Je nach Anliegen arbeite ich mit kinesiologischen Techniken und sanfter Körperarbeit.",
      },
    ],
  },
  profile: sharedClaudiaProfile,
  learnMore: {
    eyebrow: "Mehr erfahren",
    heading: "Alle Informationen zur Kinesiologie",
    description:
      "Auf der Hauptseite erfährst du mehr über den Muskeltest, meine Arbeitsweise als eidg. dipl. Komplementärtherapeutin, weitere Anwendungsbereiche sowie Kosten und Versicherung.",
    ctaLabel: "Mehr über Kinesiologie lesen",
    href: "/leistungen/kinesiologie",
  },
  faq: [
    {
      question: "Was bietet Kinesiologie bei Schlafproblemen?",
      answer: "Wenn du schwer einschläfst, nachts wach liegst oder morgens erschöpft bist, schauen wir gemeinsam, was dich rund um deinen Schlaf beschäftigt. Kinesiologie kann dich dabei ergänzend begleiten. Im Infogespräch kannst du herausfinden, ob meine Arbeitsweise zu dir passt.",
    },
    {
      question: "Was erwartet mich im kostenlosen Infogespräch?",
      answer: "Du hast 30 Minuten Zeit, mir von deinem Schlaf zu erzählen und Fragen zu stellen. Ich erkläre dir, wie ich arbeite. Das Gespräch ist kostenlos und unverbindlich.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer: "Wir beginnen mit einem Gespräch über deinen Schlaf und deine persönliche Situation. Danach können ein kinesiologischer Muskeltest und sanfte Körperarbeit Teil der Sitzung sein. Wir stimmen das Vorgehen gemeinsam auf dein Anliegen ab.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Schlafprobleme. Ich erkläre dir, wie eine kinesiologische Sitzung abläuft.",
    medicalNote:
      "Hinweis: Der kinesiologische Muskeltest ist keine medizinische Diagnose. Bei anhaltenden Schlafproblemen ist eine ärztliche Abklärung sinnvoll.",
  },
};

export const kinderwunschLanding: TopicLandingData = {
  id: "kinderwunsch",
  canonicalPath: "/kinderwunsch",
  theme: "wine",
  contactTopic: "Kinderwunsch",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch zum Thema Kinderwunsch vereinbaren.",
  hero: {
    eyebrow: "ADLIGENSWIL BEI LUZERN",
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Kinderwunsch",
    lead: [
      "Jeden Monat hoffen, warten und wieder enttäuscht werden?",
      "Vielleicht fühlst du dich unter Druck, ziehst dich zurück oder hörst Sätze wie «Entspann dich doch einfach mal».",
      "Dieser Weg verlangt dir und deiner Partnerschaft viel ab.",
    ],
    contactHeading: sharedHeroContactHeading,
    contactDescription: sharedHeroContactDescription,
    image: {
      src: "/images/layout images/partnerschaft-haende-leinen.webp",
      alt: "Zwei verbundene Hände mit Ringen auf hellem Leinentuch neben getrocknetem Lavendel und Eukalyptus",
      objectPosition: "50% 42%",
      objectPositionMobile: "50% 40%",
    },
  },
  approach: {
    triedHeading: "Schon versucht?",
    triedItems: [
      "Zyklus-Tracking",
      "Ovulationstests",
      "Nahrungsergänzung",
      "Yoga und Entspannung",
      "Hormonbehandlungen",
      "Medizinische Begleitung",
    ],
    triedClosing: "Und trotzdem bleibt der Wunsch bislang unerfüllt.",
    approachHeading: "Wie ich dich bei Kinderwunsch begleite",
    approachText:
      "In meiner Praxis bekommst du Raum für deine Gefühle und für das, was dich in dieser Zeit bewegt. Wir schauen gemeinsam, was deinen Körper und dein Nervensystem belastet, und suchen Wege zurück in mehr Ruhe und Stabilität. Auch ergänzend zu Arztterminen, Untersuchungen und Behandlungen wie IVF oder ICSI.",
  },
  conversationSteps: sharedConversationSteps,
  method: {
    steps: [
      {
        title: "Gespräch",
        text: "Du erzählst in Ruhe, wo du auf deinem Weg stehst, was dich belastet und was du dir wünschst.",
      },
      {
        title: "Muskeltest",
        text: "Ich achte darauf, wie deine Muskeln reagieren, und beziehe diese Rückmeldung in die Sitzung ein.",
      },
      {
        title: "Individuelle Methoden",
        text: "Je nach Anliegen arbeite ich mit kinesiologischen Techniken und sanfter Körperarbeit.",
      },
    ],
  },
  profile: sharedClaudiaProfile,
  learnMore: {
    eyebrow: "Mehr erfahren",
    heading: "Mehr über meine Kinderwunschbegleitung lesen",
    description:
      "Auf der Hauptseite findest du weitere Details zur Begleitung bei natürlichem Kinderwunsch, während IVF, ICSI oder IUI, nach einem Verlust, in der Partnerschaft sowie zu Kosten und Versicherung.",
    ctaLabel: "Zur Kinderwunsch-Hauptseite",
    href: "/leistungen/kinderwunsch",
  },
  faq: [
    {
      question: "Wie begleitet Kinesiologie bei Kinderwunsch?",
      answer: "Wenn das Warten, der Druck oder medizinische Termine an deinen Kräften zehren, liegt der Fokus auf Stressregulation, emotionaler Entlastung und mehr Verbindung zu deinem Körper. Kinesiologie ersetzt keine medizinische Behandlung und gibt keine Schwangerschaftsversprechen, kann dich aber ergänzend stärken.",
    },
    {
      question: "Kann ich Kinesiologie begleitend zu IVF oder ICSI nutzen?",
      answer: "Ja. Viele Frauen und Paare suchen gerade rund um Termine, Untersuchungen, hormonelle Stimulation und Wartephasen eine ruhige Begleitung, um Anspannung und Erschöpfung abzubauen. Wir stimmen die Sitzungen auf deinen Rhythmus ab.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer: "Wir beginnen mit einem Gespräch über deine Situation und deine Fragen. Danach können ein kinesiologischer Muskeltest und sanfte Körperarbeit Teil der Sitzung sein. Du bestimmst jederzeit das Tempo.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Situation rund um den Kinderwunsch. Ich erkläre dir, wie eine kinesiologische Sitzung abläuft.",
    medicalNote:
      "Hinweis: Der kinesiologische Muskeltest ist keine medizinische Diagnose und ersetzt keine ärztliche Kinderwunschbehandlung. Kinesiologie begleitet dich ergänzend bei Stressregulation und emotionaler Entlastung.",
  },
};

export const zyklusbeschwerdenLanding: TopicLandingData = {
  id: "zyklusbeschwerden",
  canonicalPath: "/zyklusbeschwerden",
  theme: "wine",
  contactTopic: "Kinesiologie",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch zum Thema Zyklusbeschwerden vereinbaren.",
  hero: {
    eyebrow: "ADLIGENSWIL BEI LUZERN",
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Zyklusbeschwerden",
    lead: [
      "Schmerzhafte Mens, PMS, Stimmungsschwankungen, Brustspannen, Kopfschmerzen oder ein unregelmässiger Zyklus?",
      "Vielleicht hörst du in der Praxis «alles normal» oder den Rat zur Pille, obwohl es dir jeden Monat zu schaffen macht.",
      "Du wünschst dir wieder mehr Leichtigkeit in deinem Zyklus.",
    ],
    contactHeading: sharedHeroContactHeading,
    contactDescription: sharedHeroContactDescription,
    image: {
      src: "/images/layout images/frau-tee-entspannt-sofa-v2.webp",
      alt: "Lächelnde Frau sitzt entspannt mit einer warmen Tasse Tee auf dem Sofa",
      objectPosition: "53% 32%",
      objectPositionMobile: "53% 28%",
    },
  },
  approach: {
    triedHeading: "Schon versucht?",
    triedItems: ["Mönchspfeffer", "Magnesium", "Schmerzmittel", "Wärmeflasche", "Tipps aus Foren"],
    triedClosing: "Vielleicht suchst du nach einer Begleitung, die über kurzfristige Linderung hinausgeht.",
    approachHeading: "Wie ich dich bei Zyklusbeschwerden begleite",
    approachText:
      "Wir schauen gemeinsam hin, was hinter deinen Zyklusbeschwerden stecken könnte und was deinen Körper zusätzlich fordert. In der Sitzung verbinde ich das Gespräch mit kinesiologischen Techniken und sanfter Körperarbeit, um deinen Körper zu entlasten und wieder mehr Balance zu unterstützen.",
  },
  conversationSteps: sharedConversationSteps,
  method: {
    steps: [
      {
        title: "Gespräch",
        text: "Du erzählst, welche Zyklusbeschwerden dich begleiten, wie dein Alltag aussieht und was du dir wünschst.",
      },
      {
        title: "Muskeltest",
        text: "Ich achte darauf, wie deine Muskeln reagieren, und beziehe diese Rückmeldung in die Sitzung ein.",
      },
      {
        title: "Individuelle Methoden",
        text: "Je nach Anliegen arbeite ich mit kinesiologischen Techniken und sanfter Körperarbeit.",
      },
    ],
  },
  profile: sharedClaudiaProfile,
  learnMore: {
    eyebrow: "Mehr erfahren",
    heading: "Alle Informationen zur Kinesiologie",
    description:
      "Auf der Hauptseite erfährst du mehr über den Muskeltest, meine Arbeitsweise als eidg. dipl. Komplementärtherapeutin, weitere Anwendungsbereiche sowie Kosten und Versicherung.",
    ctaLabel: "Mehr über Kinesiologie lesen",
    href: "/leistungen/kinesiologie",
  },
  faq: [
    {
      question: "Was bietet Kinesiologie bei Zyklusbeschwerden?",
      answer: "Bei schmerzhafter Mens, PMS, Stimmungsschwankungen, Brustspannen oder unregelmässigem Zyklus schauen wir gemeinsam auf körperliche und emotionale Belastungsmuster. Kinesiologie ersetzt keine ärztliche Abklärung, kann dich aber ergänzend begleiten.",
    },
    {
      question: "Was erwartet mich im kostenlosen Infogespräch?",
      answer: "Du hast 30 Minuten Zeit, mir von deinen Zyklusbeschwerden zu erzählen und Fragen zu stellen. Ich erkläre dir, wie ich arbeite. Das Gespräch ist kostenlos und unverbindlich.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer: "Wir beginnen mit einem Gespräch über deinen Zyklus und deine persönliche Situation. Danach können ein kinesiologischer Muskeltest und sanfte Körperarbeit Teil der Sitzung sein. Wir stimmen das Vorgehen gemeinsam auf dein Anliegen ab.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Zyklusbeschwerden. Ich erkläre dir, wie eine kinesiologische Sitzung abläuft.",
    medicalNote:
      "Hinweis: Der kinesiologische Muskeltest ist keine medizinische Diagnose. Bei starken oder anhaltenden Zyklusbeschwerden ist eine ärztliche Abklärung sinnvoll.",
  },
};

export const nackenschmerzenLanding: TopicLandingData = {
  id: "nackenschmerzen",
  canonicalPath: "/nackenschmerzen",
  theme: "sage",
  contactTopic: "Kinesiologie",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch zum Thema Nackenschmerzen vereinbaren.",
  hero: {
    eyebrow: "ADLIGENSWIL BEI LUZERN",
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Nackenschmerzen",
    lead: [
      "Steifer Nacken, harte Schultern, Ziehen zwischen den Schulterblättern oder Kopfschmerzen, die vom Nacken hochziehen?",
      "Morgens fühlst du dich oft wie ein Brett. Vielleicht kommt auch Schwindel oder Zähneknirschen dazu.",
      "Kaum ist Stress da, zieht sich der Nacken wieder zusammen.",
    ],
    contactHeading: sharedHeroContactHeading,
    contactDescription: sharedHeroContactDescription,
    image: {
      src: "/images/Kinesiology/nackenschmerzen-behandlung-claudia.webp",
      alt: "Claudia Dimmler begleitet eine Klientin sanft im Kopf- und Nackenbereich auf der Liege",
      objectPosition: "65% 32%",
      objectPositionMobile: "65% 28%",
    },
  },
  approach: {
    triedHeading: "Schon versucht?",
    triedItems: [
      "Schmerzmittel und Salben",
      "Wärmepflaster",
      "Massage",
      "Physiotherapie",
      "Dehnübungen",
      "Entspannungsübungen",
      "Nahrungsergänzung",
    ],
    triedClosing: "Vieles bringt nur kurzzeitig Linderung, dann kehrt die Verspannung wieder zurück.",
    approachHeading: "Wie ich dich bei Nackenschmerzen begleite",
    approachText:
      "Wir schauen gemeinsam hin, was hinter der Verspannung steckt und wann dein Körper festhält. In der Sitzung verbinde ich das Gespräch mit kinesiologischen Techniken und sanfter Körperarbeit, um Anspannung und Belastungsmuster dort zu betrachten, wo sie entstehen.",
  },
  conversationSteps: sharedConversationSteps,
  method: {
    steps: [
      {
        title: "Gespräch",
        text: "Du erzählst, wo es zieht oder spannt, was bisher geholfen hat und welche Belastungen gerade da sind.",
      },
      {
        title: "Muskeltest",
        text: "Ich achte darauf, wie deine Muskeln reagieren, und beziehe diese Rückmeldung in die Sitzung ein.",
      },
      {
        title: "Individuelle Methoden",
        text: "Je nach Anliegen arbeite ich mit kinesiologischen Techniken und sanfter Körperarbeit.",
      },
    ],
  },
  profile: sharedClaudiaProfile,
  learnMore: {
    eyebrow: "Mehr erfahren",
    heading: "Alle Informationen zur Kinesiologie",
    description:
      "Auf der Hauptseite erfährst du mehr über den Muskeltest, meine Arbeitsweise als eidg. dipl. Komplementärtherapeutin, weitere Anwendungsbereiche sowie Kosten und Versicherung.",
    ctaLabel: "Mehr über Kinesiologie lesen",
    href: "/leistungen/kinesiologie",
  },
  faq: [
    {
      question: "Was bietet Kinesiologie bei Nackenschmerzen und Verspannungen?",
      answer: "Wenn Nacken, Schultern oder Kiefer immer wieder verkrampfen, schauen wir neben der körperlichen Ebene auch auf Stress und Belastungsmuster. Kinesiologie kann dich ergänzend zu Massage, Physiotherapie oder ärztlicher Behandlung begleiten.",
    },
    {
      question: "Was erwartet mich im kostenlosen Infogespräch?",
      answer: "Du hast 30 Minuten Zeit, mir von deinen Nackenschmerzen und Verspannungen zu erzählen und Fragen zu stellen. Ich erkläre dir, wie ich arbeite. Das Gespräch ist kostenlos und unverbindlich.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer: "Wir beginnen mit einem Gespräch über deine Beschwerden und deine persönliche Situation. Danach können ein kinesiologischer Muskeltest und sanfte Körperarbeit Teil der Sitzung sein. Wir stimmen das Vorgehen gemeinsam auf dein Anliegen ab.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Nackenschmerzen und Verspannungen. Ich erkläre dir, wie eine kinesiologische Sitzung abläuft.",
    medicalNote:
      "Hinweis: Der kinesiologische Muskeltest ist keine medizinische Diagnose. Bei starken, neu auftretenden oder anhaltenden Nackenschmerzen sowie Schwindel ist eine ärztliche Abklärung sinnvoll.",
  },
};
