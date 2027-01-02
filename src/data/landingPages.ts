import type { LandingFaqItem, LandingProfileData, LandingStepItem, TopicLandingData } from "@/components/landing";
import { portraitHero } from "@/data/portraitHero";
import { site } from "@/data/site";

const sharedProfileMedia = {
  desktopImage: "/images/hero/claudia-dimmler-kinesiologie-yoga-adligenswil-desktop.webp",
  mobileImage: "/images/hero/claudia-dimmler-portraet-adligenswil-mobil.webp",
  imageAlt: portraitHero.imageAlt,
} as const;

const sharedStep1: LandingStepItem = {
  title: "Kostenfreies Infogespräch",
  text: [
    "Das Gespräch dauert max. 20 Minuten und ist unverbindlich. Schreibe mir via Kontaktformular, per WhatsApp oder buche online den Termin «Kostenfreies Kennenlerngespräch».",
    "Natürlich darfst du auch direkt einen Online-Termin buchen oder einen passenden Termin anfragen.",
  ],
};

const sharedStep2: LandingStepItem = {
  title: "Passt Kinesiologie zu dir?",
  text: "Wir finden gemeinsam heraus, ob du Kinesiologie ausprobieren möchtest. Wenn es für dich passt, vereinbaren wir gleich deinen ersten Termin – oder du buchst ihn direkt online beziehungsweise fragst mich per WhatsApp oder Kontaktformular nach einem passenden Termin.",
};

export const sharedConversationSteps: LandingStepItem[] = [
  sharedStep1,
  sharedStep2,
  {
    title: "Individuelle kinesiologische Therapie",
    text: "Ab der ersten Sitzung wird deine Selbstregulation gefördert, ein bewusster Umgang mit deiner aktuellen Situation gefunden und deine Gesundheit gestärkt.",
  },
];

const kinderwunschConversationSteps: LandingStepItem[] = [
  sharedStep1,
  {
    title: "Passt Kinesiologie?",
    text: sharedStep2.text,
  },
  {
    title: "Individuelle kinesiologische Therapie",
    text: "Ab der ersten Sitzung wird Stress reduziert, deine Selbstregulation gefördert und ein bewusster Umgang mit deiner aktuellen Situation gefunden.",
  },
];

export const sharedClaudiaProfile: LandingProfileData = {
  eyebrow: "Über Claudia Dimmler",
  heading: "Hallo, ich bin Claudia Dimmler",
  paragraphs: [
    "Als eidg. dipl. Komplementärtherapeutin in Kinesiologie begleite ich Menschen dabei, neue Wege zu mehr Wohlbefinden und innerer Balance zu finden.",
  ],
  ...sharedProfileMedia,
};

export const sharedFaqItems: LandingFaqItem[] = [
  {
    question: "Wie lange dauert eine Sitzung?",
    answer:
      "Die erste kinesiologische Sitzung dauert rund 90 Minuten. Für Folgesitzungen sind in der Regel 60 bis 75 Minuten vorgesehen.",
  },
  {
    question: "Was kostet eine kinesiologische Sitzung?",
    answer:
      "Das Infogespräch ist kostenlos. Bei einer kinesiologischen Sitzung richten sich die Kosten nach der Dauer der Behandlung in 5-Minuten-Schritten. Den aktuellen Tarif erfährst du im Infogespräch oder in den AGB.",
    link: { href: "/agb", label: "Aktuelle Tarife in den AGB ansehen", external: false },
  },
  {
    question: "Beteiligt sich die Krankenkasse an den Kosten?",
    answer:
      "Ja, wenn du eine Zusatzversicherung hast, beteiligt sich die Krankenkasse im Rahmen deiner persönlichen Vertragsvereinbarungen an den Behandlungskosten. Ich bin für Kinesiologie EMR-zertifiziert. Erkundige dich vor deiner ersten Sitzung bei deiner Versicherung, welchen Betrag sie übernimmt. Es lohnt sich auch nachzufragen, wenn du keine Zusatzversicherung hast – manchmal wird dir anderweitig ein Anteil an die Behandlung finanziert.",
  },
  {
    question: "Wo ist die Praxis und wie komme ich hin?",
    blocks: [
      {
        heading: "Praxisstandort Adligenswil – Montag / Dienstag / Mittwoch",
        text: `Du findest meine Praxis an der ${site.locations.adligenswil.street} in ${site.locations.adligenswil.postalCode} ${site.locations.adligenswil.locality} bei Luzern. Es gibt kostenlose Parkplätze vor Ort. Mit dem Postauto Nr. 73 erreichst du die Haltestelle Adligenswil, Sagi.`,
        link: {
          href: site.locations.adligenswil.mapsDirectionsUrl,
          label: "Route zum Praxisstandort Adligenswil öffnen",
          external: true,
        },
      },
      {
        heading: "Praxisstandort Luzern – Donnerstag",
        text: `${site.locations.luzern.street}, med&motion, ${site.locations.luzern.postalCode} ${site.locations.luzern.locality}. Es gibt kostenlose Parkplätze vor Ort. Mit dem Bus Nr. 4 erreichst du die Haltestelle Würzenbachmatte.`,
        link: {
          href: site.locations.luzern.mapsDirectionsUrl,
          label: "Route zum Praxisstandort Luzern öffnen",
          external: true,
        },
      },
    ],
  },
];

const sharedEyebrow = "ADLIGENSWIL / LUZERN";
const sharedHeroContactHeading = "Dein erster Schritt";
const sharedHeroContactDescription =
  "Im kostenlosen, unverbindlichen Infogespräch klären wir gemeinsam, ob Kinesiologie zu dir passt. Das Gespräch dauert max. 20 Minuten.";

export const schlafproblemeLanding: TopicLandingData = {
  id: "schlafprobleme",
  canonicalPath: "/schwerpunkte/schlafprobleme",
  theme: "sage",
  contactTopic: "Kinesiologie",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch vereinbaren.",
  hero: {
    eyebrow: sharedEyebrow,
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Schlafproblemen",
    lead: [
      "Du schläfst schlecht ein, wachst nachts auf oder fühlst dich morgens wie gerädert?",
      "Du hast schon einiges ausprobiert und liegst trotzdem immer wieder wach.",
      "Deine Gedanken kreisen weiter – oder du bist todmüde, kannst aber einfach nicht einschlafen?",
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
  profile: {
    eyebrow: "Über Claudia Dimmler",
    heading: "Meine persönliche Erfahrung mit Schlafbeschwerden",
    paragraphs: [
      "Mich plagten einige Jahre lang Schlafbeschwerden. Todmüde legte ich mich ins Bett und just ab diesem Moment war ich hellwach. Manchmal waren es Gedanken, die kreisten – oft aber war zuerst das Wachliegen da, welches dann kreisende Gedanken hervorbrachte.",
      "Ich lag bis 02.00 oder 03.00 Uhr wach, und nach einer kurzen Schlafphase wurde ich mit dem ersten Geräusch geweckt und konnte nicht mehr einschlafen. Diese Zeit war äusserst anstrengend. Ich wusste oft nicht, wie ich den Tag überstehen werde, und sehnte mich trotzdem immer wieder nach dem Abend. Der Kreislauf wiederholte sich über Monate, und weitere Symptome begannen sich dazuzugesellen.",
      "Heute geht es mir gut – ich habe einen Weg gefunden, mit meinen Schlafbeschwerden, die ich inzwischen als Hinweis meines Körpers betrachte, umzugehen.",
    ],
    closing:
      "Ich weiss, wie zermürbend Phasen des gestörten Schlafs sein können. Deshalb ist es mir ein grosses Anliegen, Menschen mit ähnlichen Problemen zu unterstützen.",
    ...sharedProfileMedia,
  },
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
      answer:
        "Wenn du schwer einschläfst, nachts wach liegst oder morgens erschöpft bist, schauen wir gemeinsam, was dich rund um deinen Schlaf beschäftigt und was aus dem Lot oder störend ist. Durch die körperzentrierte Arbeitsweise der Kinesiologie werden Blockaden und Stressfaktoren erkannt und therapeutisch gelöst.",
    },
    {
      question: "Was erwartet mich im kostenlosen Infogespräch?",
      answer:
        "Du hast bis zu 20 Minuten Zeit, mir von deinem Schlaf zu erzählen und Fragen zu stellen. Ich erkläre dir, wie ich arbeite. Das Gespräch ist kostenlos und unverbindlich.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer:
        "Wir beginnen mit einem Gespräch über deinen Schlaf und deine persönliche Situation. Danach wird die körperzentrierte Arbeit, in welcher die Muskeltestung als körpereigenes Feedbacksystem genutzt wird, Teil der Sitzung sein. Im Nachgespräch wird die ganze Sitzung nochmals aufgegriffen und es werden nachhaltige Schritte besprochen. Das Vorgehen ist individuell und auf dich und dein Anliegen angepasst.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Schlafprobleme. Du stellst Fragen, ich antworte.",
    medicalNote:
      "Hinweis: In der Kinesiologie werden keine medizinischen Diagnosen gestellt. Bei anhaltenden Schlafproblemen ist eine ärztliche Abklärung sinnvoll.",
  },
};

export const kinderwunschLanding: TopicLandingData = {
  id: "kinderwunsch",
  canonicalPath: "/schwerpunkte/kinderwunsch",
  theme: "wine",
  contactTopic: "Kinderwunsch",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch zum Thema Kinderwunsch vereinbaren.",
  hero: {
    eyebrow: sharedEyebrow,
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Kinderwunsch",
    lead: [
      "Jeden Monat hoffen, warten und wieder enttäuscht werden?",
      "Vielleicht fühlst du dich unter Druck, ziehst dich zurück oder hörst Sätze wie «Entspann dich doch einfach mal».",
      "Dieser Weg ist sehr ermüdend und verlangt dir und deiner Partnerschaft viel ab.",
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
    triedClosing: "Und trotzdem bleibt der Wunsch unerfüllt.",
    approachHeading: "Wie ich dich bei Kinderwunsch begleite",
    approachText:
      "In meiner Praxis bekommst du Raum für deine Gefühle und für das, was dich in dieser Zeit bewegt. Wir schauen gemeinsam, was deinen Körper und dein Nervensystem belastet, und suchen Wege zurück in mehr Ruhe und Stabilität. Auch ergänzend zu Arztterminen, Untersuchungen und Behandlungen wie IVF, IUI oder ICSI.",
  },
  conversationSteps: kinderwunschConversationSteps,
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
  profile: {
    eyebrow: "Über Claudia Dimmler",
    heading: "Mein eigener Kinderwunschweg",
    paragraphs: [
      "Aus eigener Erfahrung weiss ich, wie sehr ein unerfüllter Kinderwunsch das Leben, die Gedanken und die Gefühle bestimmen kann.",
      "Als wir uns ein drittes Kind wünschten, gingen wir zunächst ganz unbeschwert an das Thema heran. Doch die Monate vergingen, ohne dass sich eine Schwangerschaft einstellte. Nach einem Jahr des vergeblichen Versuchens veränderte sich etwas in mir. Obwohl ich bereits zwei Kinder hatte, fühlte ich mich plötzlich, als hätte ich noch gar keine. Ich konnte unser Familienleben kaum mehr geniessen, war neidisch auf andere und konnte schwangere Frauen kaum ertragen.",
      "Der Kinderwunsch bestimmte zunehmend unseren Alltag. Nähe und Intimität richteten sich nach den vermeintlich richtigen Zeitpunkten. Jeden Monat das Warten auf den Eisprung, danach die Hoffnung – und schliesslich wieder die ersten Anzeichen der Menstruation. Mit ihnen kam die bodenlose Enttäuschung. Monat für Monat. Ich verstand die Welt nicht mehr. Ein Kind zu bekommen, das musste doch etwas ganz Natürliches sein!",
      "Eine Untersuchung brachte schliesslich eine niederschmetternde Diagnose: frühzeitige Wechseljahre. Mir wurde gesagt, dass ich auch mit unterstützenden Massnahmen keine Chancen hätte, schwanger zu werden. Für mich brach eine Welt zusammen.",
      "Knapp drei Jahre nach dieser Diagnose wurde ich – entgegen aller damaligen Erwartungen – nochmals schwanger. Trotz Komplikationen während der Schwangerschaft durfte ich schliesslich unsere dritte Tochter in die Arme schliessen.",
      "Diese Erfahrungen haben mich tief geprägt. Ich weiss, wie es sich anfühlt, wenn der Kinderwunsch das ganze Leben vereinnahmt und kaum noch Platz für Leichtigkeit und Freude bleibt. Deshalb ist es mir heute ein Herzensanliegen, Frauen und Paare auf ihrem Kinderwunschweg zu begleiten – aus dem belastenden Gedankenkarussell herauszufinden, Stress zu regulieren und wieder mehr Gelassenheit und Vertrauen in den eigenen Körper zu entwickeln.",
    ],
    closing:
      "Jeder Körper bringt seine eigene Ausgangslage mit. Manchmal sind die Voraussetzungen herausfordernd und nicht so, wie wir sie uns wünschen würden. Doch diese Ausgangslage ist nicht zwingend gleichbedeutend mit einer festgelegten Zukunft. Unser Körper kann seine vorhandenen Möglichkeiten und Ressourcen unterschiedlich nutzen – ich möchte Frauen und Paare darin bestärken, dem eigenen Körper wieder mehr Vertrauen zu schenken.",
    ...sharedProfileMedia,
  },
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
      blocks: [
        {
          text: "Wenn das Warten, der Druck oder medizinische Termine an deinen Kräften zehren, liegt der Fokus auf Stressregulation, emotionaler Entlastung und mehr Verbindung zu deinem Körper.",
        },
        {
          text: "Bei natürlicher Begleitung, ohne medizinische Intervention, schauen wir auch gezielt darauf, deinen Zyklus in Anatomie und Physiologie zu unterstützen. Nebst einer medizinischen Behandlung liegt der Fokus auf Stressregulation bei dir selbst oder auch in der Partnerschaft.",
        },
        {
          text: "Kinesiologie ersetzt keine medizinische Behandlung und gibt keine Schwangerschaftsversprechen, kann dich aber ergänzend stärken.",
        },
      ],
    },
    {
      question: "Kann ich Kinesiologie begleitend zu IVF oder ICSI nutzen?",
      answer:
        "Ja. Viele Frauen und Paare suchen gerade rund um Termine, Untersuchungen, hormonelle Stimulation und Wartephasen eine ruhige Begleitung, um Anspannung und Erschöpfung abzubauen. Wir stimmen die Sitzungen auf deinen Rhythmus ab.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer:
        "Wir beginnen mit einem Gespräch über deine Situation und deine Fragen. Danach wird die körperzentrierte Arbeit, in welcher die Muskeltestung als körpereigenes Feedbacksystem genutzt wird, Teil der Sitzung sein. Im Nachgespräch wird die ganze Sitzung nochmals aufgegriffen und es werden nachhaltige Schritte besprochen. Das Vorgehen ist individuell und auf dich und dein Anliegen angepasst.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie für dich passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Situation rund um den Kinderwunsch. Du stellst Fragen, ich antworte.",
    medicalNote:
      "Hinweis: In der Kinesiologie werden keine medizinischen Diagnosen gestellt. Kinesiologie begleitet dich als natürliche Kinderwunschbegleitung oder ergänzend zu einer medizinisch unterstützten Kinderwunschbehandlung. Kinesiologie gibt keine Schwangerschaftsversprechen, kann dich aber stärken.",
  },
};

export const zyklusbeschwerdenLanding: TopicLandingData = {
  id: "zyklusbeschwerden",
  canonicalPath: "/schwerpunkte/zyklusbeschwerden",
  theme: "wine",
  contactTopic: "Kinesiologie",
  whatsappMessage: "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch zum Thema Zyklusbeschwerden vereinbaren.",
  hero: {
    eyebrow: sharedEyebrow,
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Zyklusbeschwerden",
    lead: [
      "Schmerzhafte Mens, PMS, Stimmungsschwankungen, Brustspannen, Kopfschmerzen, übermässige Blutungen oder ein unregelmässiger Zyklus?",
      "Vielleicht hörst du in der Praxis «alles normal», obwohl es dir jeden Monat zu schaffen macht – oder du bekommst den Rat zur «Pille».",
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
    triedClosing:
      "Vielleicht suchst du nach einer Begleitung, die über kurzfristige oder hormonell initiierte Linderung hinausgeht.",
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
  profile: {
    eyebrow: "Über Claudia Dimmler",
    heading: "Warum mir Zyklusbeschwerden am Herzen liegen",
    paragraphs: [
      "Vielleicht, weil ich eine Frau bin und das Auf und Ab in den Phasen des Zyklus selbst kenne? Bei mir persönlich waren es eher die Wechseljahre, die mich gefordert haben – nichtsdestotrotz gehört all das eng zusammen.",
      "Aus meiner Sicht sind Zyklusbeschwerden wichtige Hinweise darauf, was im Körper nicht im Lot ist und wo wir Potenzial für unsere Gesundheit entdecken können. Oft ist nicht allein der Ablauf der Hormone gestört – vielmals ist es das, was rund um den Zyklus geschieht.",
    ],
    closing:
      "Betrachten wir dies ganz aufmerksam, können wir einerseits den Zyklus ins Gleichgewicht bringen und andererseits ganz viel Gutes für unsere gesamte Gesundheit leisten.",
    ...sharedProfileMedia,
  },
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
      answer:
        "Bei schmerzhafter Mens, PMS, Stimmungsschwankungen, Brustspannen, übermässiger Blutung oder unregelmässigem Zyklus schauen wir gemeinsam auf körperliche und emotionale Belastungsmuster.",
    },
    {
      question: "Was erwartet mich im kostenlosen Infogespräch?",
      answer:
        "Du hast bis zu 20 Minuten Zeit, mir von deinen Zyklusbeschwerden zu erzählen und Fragen zu stellen. Ich erkläre dir, wie ich arbeite. Das Gespräch ist kostenlos und unverbindlich.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer:
        "Wir beginnen mit einem Gespräch über deinen Zyklus und deine persönliche Situation. Danach wird die körperzentrierte Arbeit, in welcher die Muskeltestung als körpereigenes Feedbacksystem genutzt wird, Teil der Sitzung sein. Im Nachgespräch wird die ganze Sitzung nochmals aufgegriffen und es werden nachhaltige Schritte besprochen. Das Vorgehen ist individuell und auf dich und dein Anliegen angepasst.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Zyklusbeschwerden. Du stellst Fragen, ich antworte.",
    medicalNote:
      "Hinweis: In der Kinesiologie werden keine medizinischen Diagnosen gestellt. Bei anhaltenden Zyklusbeschwerden ist eine ärztliche Abklärung sinnvoll.",
  },
};

export const verspannungenNackenschmerzenLanding: TopicLandingData = {
  id: "verspannungen-nackenschmerzen",
  canonicalPath: "/schwerpunkte/verspannungen-nackenschmerzen",
  theme: "sage",
  contactTopic: "Kinesiologie",
  whatsappMessage:
    "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch zum Thema Verspannungen und Nackenschmerzen vereinbaren.",
  hero: {
    eyebrow: sharedEyebrow,
    titlePrefix: "Kinesiologie",
    titleEmphasis: "bei Verspannungen",
    lead: [
      "Steifer Nacken, harte Schultern, Ziehen zwischen den Schulterblättern oder Kopfschmerzen, die vom Nacken hochziehen?",
      "Morgens fühlst du dich oft wie ein Brett. Vielleicht kommt auch Schwindel oder Zähneknirschen dazu.",
      "Kaum ist Stress da, zieht sich die ganze Muskulatur wieder zusammen.",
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
    triedClosing: "Vieles bringt nur kurzzeitig Linderung, dann kehren die Verspannungen wieder zurück.",
    approachHeading: "Wie ich dich bei Nackenschmerzen begleite",
    approachText:
      "Wir schauen gemeinsam hin, was hinter den Verspannungen steckt, wann und warum dein Körper festhält. In der Sitzung verbinde ich das Gespräch mit kinesiologischen Techniken und sanfter Körperarbeit, um Anspannung und Belastungsmuster dort zu betrachten, wo sie entstehen.",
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
  profile: {
    eyebrow: "Über Claudia Dimmler",
    heading: "Meine persönliche Erfahrung mit Verspannungen und Nackenschmerzen",
    paragraphs: [
      "Ich bin ein sehr aktiver Mensch und fühle mich wohl, wenn viel läuft. Familie, Beruf, Weiterbildungen und der Aufbau meiner beiden Geschäftszweige liessen meinen Alltag oft sehr ausgefüllt sein. Verspannungen und Nackenschmerzen gehörten für mich lange einfach dazu. Spannungsbedingte Kopfschmerzen bis hin zu Migräneattacken waren die Folge. Nach schulmedizinischen Abklärungen blieb mir vor allem die Empfehlung, möglichst frühzeitig Schmerzmittel einzunehmen.",
      "Erst durch die Kinesiologie fand ich einen anderen Weg. Mit kinesiologischen Techniken konnte ich meine körperlichen Verspannungen lösen und gleichzeitig lernen, meine Beschwerden als mögliche Hinweise meines Körpers auf Belastungen und Ungleichgewichte wahrzunehmen. Ich erkannte die Zusammenhänge zwischen meinem Lebensstil und meinen Verspannungen und lernte, bewusster auf meine eigenen Bedürfnisse zu achten und auch einmal einen Gang zurückzuschalten. Heute benötige ich nur noch äusserst selten Medikamente.",
    ],
    closing:
      "Genau diese Erfahrung möchte ich weitergeben: Menschen dabei unterstützen, körperliche Spannungen zu lösen, die Signale ihres Körpers besser zu verstehen und selbst Wege zu finden, langfristig achtsamer und ausgeglichener mit sich umzugehen.",
    ...sharedProfileMedia,
  },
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
      answer:
        "Wenn Nacken, Schultern oder Kiefer immer wieder verkrampfen, schauen wir neben der körperlichen Ebene auch auf Stress und Belastungsmuster. Kinesiologie kann dich ergänzend zu Massage, Physiotherapie oder ärztlicher Behandlung begleiten.",
    },
    {
      question: "Was erwartet mich im kostenlosen Infogespräch?",
      answer:
        "Du hast bis zu 20 Minuten Zeit, mir von deinen Nackenschmerzen und Verspannungen zu erzählen und Fragen zu stellen. Ich erkläre dir, wie ich arbeite. Das Gespräch ist kostenlos und unverbindlich.",
    },
    {
      question: "Wie läuft die erste kinesiologische Sitzung ab?",
      answer:
        "Wir beginnen mit einem Gespräch über deine Beschwerden und deine persönliche Situation. Danach wird die körperzentrierte Arbeit, in welcher die Muskeltestung als körpereigenes Feedbacksystem genutzt wird, Teil der Sitzung sein. Im Nachgespräch wird die ganze Sitzung nochmals aufgegriffen und es werden nachhaltige Schritte besprochen. Das Vorgehen ist individuell und auf dich und dein Anliegen angepasst.",
    },
    ...sharedFaqItems,
  ],
  finalCta: {
    heading: "Lass uns herausfinden, ob Kinesiologie zu dir passt.",
    description:
      "Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Nackenschmerzen und Verspannungen. Du stellst Fragen, ich antworte.",
    medicalNote:
      "Hinweis: In der Kinesiologie werden keine medizinischen Diagnosen gestellt. Bei anhaltenden Schmerzen und Verspannungen ist eine ärztliche Abklärung sinnvoll.",
  },
};
