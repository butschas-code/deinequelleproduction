import type { Metadata } from "next";
import Image from "next/image";
import { ContactChoices } from "@/components/contact/ContactChoices";
import { DesignChromePortal } from "@/components/deinequelle/DesignChromePortal";
import { DesignNav } from "@/components/deinequelle/DesignNav";
import { DesignFooter } from "@/components/deinequelle/DesignPage";
import { portraitHero } from "@/data/portraitHero";
import { site } from "@/data/site";
import styles from "./schlafprobleme.module.css";

export const metadata: Metadata = {
  title: "Kinesiologie bei Schlafproblemen in Adligenswil",
  description:
    "Kinesiologie bei Schlafproblemen in Adligenswil bei Luzern. Lerne Claudia Dimmler und ihre Arbeitsweise in einem kostenlosen Kennenlerngespräch kennen.",
  alternates: { canonical: "/schlafprobleme" },
};

const conversationSteps = [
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

const whatsappMessage = "Hallo Claudia, ich möchte gerne ein kostenloses Infogespräch vereinbaren.";

const sleepFaq = [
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

export default function SchlafproblemePage() {
  return (
    <>
      <DesignChromePortal>
        <DesignNav />
      </DesignChromePortal>

      <div className="deinequelle-design-page">
        <main className={styles.landing}>
          <section className={styles.hero} aria-labelledby="schlafprobleme-titel">
            <div className={`${styles.container} ${styles.heroGrid}`}>
              <div>
                <p className={styles.eyebrow}>
                  ADLIGENSWIL BEI LUZERN
                </p>
                <h1 id="schlafprobleme-titel">
                  Kinesiologie <em>bei Schlafproblemen</em>
                </h1>
                <div className={styles.lead}>
                  <p>Du schläfst schlecht ein, wachst nachts auf oder fühlst dich morgens wie gerädert?</p>
                  <p>
                    Vielleicht hast du schon einiges ausprobiert und liegst trotzdem immer wieder wach.
                  </p>
                  <p>Deine Gedanken kreisen weiter.</p>
                </div>
                <div className={styles.heroContact}>
                  <ContactChoices
                    topic="Kinesiologie"
                    heading="Dein erster Schritt"
                    description="Im kostenlosen, unverbindlichen Infogespräch klären wir gemeinsam, ob Kinesiologie zu dir passt. Das Gespräch dauert 30 Minuten."
                    whatsappMessage={whatsappMessage}
                  />
                </div>
              </div>
              <div className={styles.heroVisual}>
                <Image
                  src="/images/hero/review/05-swiss-lake.jpg"
                  alt=""
                  fill
                  preload
                  sizes="(max-width: 640px) 95vw, (max-width: 1050px) 40vw, 560px"
                />
              </div>
            </div>
          </section>

          <div className={`${styles.container} ${styles.approach}`}>
            <section className={styles.triedPanel} aria-labelledby="schon-versucht">
              <h2 id="schon-versucht">Schon versucht?</h2>
              <ul className={styles.remedies} role="list">
                <li>Schlaftee</li>
                <li>Baldrian</li>
                <li>Melatonin</li>
                <li>Atem- und Entspannungsübungen</li>
              </ul>
              <p>Vielleicht möchtest du auf Schlafmittel verzichten.</p>
            </section>
            <section className={styles.approachPanel} aria-labelledby="besonderer-ansatz">
              <h2 id="besonderer-ansatz">Wie ich dich bei Schlafproblemen begleite</h2>
              <p>
                Wir schauen gemeinsam, wann du schlecht schläfst und was dich in diesen Momenten
                beschäftigt. In der Sitzung verbinde ich das Gespräch mit kinesiologischen Techniken
                und sanfter Körperarbeit.
              </p>
            </section>
          </div>

          <section className={styles.stepsSection} aria-labelledby="kennenlerngespraech">
            <div className={styles.container}>
              <h2 id="kennenlerngespraech">So geht es weiter</h2>
              <ol className={styles.steps} role="list">
                {conversationSteps.map(({ title, text }, index) => (
                  <li key={title}>
                    <span className={styles.stepNumber} aria-hidden="true">{index + 1}</span>
                    <div>
                      <h3>{title}</h3>
                      <p>{text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className={styles.stepsContact}>
                <ContactChoices
                  topic="Kinesiologie"
                  heading="Infogespräch vereinbaren"
                  showIntro={false}
                  whatsappMessage={whatsappMessage}
                />
              </div>
            </div>
          </section>

          <section className={styles.method} aria-labelledby="kinesiologie-ansatz">
            <div className={styles.container}>
              <div className={styles.methodHeader}>
                <h2 id="kinesiologie-ansatz">Was macht Kinesiologie besonders?</h2>
                <p>
                  In der Kinesiologie verstehen wir den Muskeltest als eine Art Sprache des
                  Körpers. Er dient als Rückmeldesystem, um mögliche unbewusste Muster und
                  Belastungen zu erkunden.
                </p>
              </div>
              <h3 id="gemeinsame-arbeit" className={styles.methodIntro}>So arbeiten wir gemeinsam</h3>
              <ul className={styles.methodList} role="list" aria-labelledby="gemeinsame-arbeit">
                <li>
                  <h4>Gespräch</h4>
                  <p>Du erzählst, wie du schläfst und was dich gerade beschäftigt.</p>
                </li>
                <li>
                  <h4>Muskeltest</h4>
                  <p>Ich achte darauf, wie deine Muskeln reagieren, und beziehe diese Rückmeldung in die Sitzung ein.</p>
                </li>
                <li>
                  <h4>Individuelle Methoden</h4>
                  <p>Je nach Anliegen arbeite ich mit kinesiologischen Techniken und sanfter Körperarbeit.</p>
                </li>
              </ul>
            </div>
          </section>

          <section className={styles.profile} aria-labelledby="claudia-dimmler">
            <picture className={styles.profilePicture}>
              <source
                media="(max-width: 767px)"
                srcSet="/images/hero/claudia-dimmler-portraet-adligenswil-mobil.webp"
                width={960}
                height={720}
              />
              <Image
                src="/images/hero/claudia-dimmler-kinesiologie-yoga-adligenswil-desktop.webp"
                alt={portraitHero.imageAlt}
                width={1672}
                height={941}
                className={styles.portrait}
                unoptimized
              />
            </picture>
            <div className={`${styles.container} ${styles.profileInner}`}>
              <div className={styles.profileCopy}>
                <h2 id="claudia-dimmler">Hallo, ich bin Claudia Dimmler</h2>
                <p>
                  Als eidg. dipl. Komplementärtherapeutin in Kinesiologie begleite ich Menschen dabei,
                  neue Wege zu mehr Wohlbefinden und innerer Balance zu finden.
                </p>
                <dl className={styles.credentials}>
                  <div>
                    <dt>Eidgenössisches Diplom</dt>
                    <dd>Komplementärtherapie, Methode Kinesiologie</dd>
                  </div>
                  <div>
                    <dt>EMR-zertifiziert</dt>
                    <dd>Je nach Police kann deine Zusatzversicherung einen Teil der Sitzungskosten übernehmen.</dd>
                  </div>
                  <div>
                    <dt>Praxis DeineQuelle</dt>
                    <dd>{site.address.formatted} bei Luzern. Parkplätze vor Ort.</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <section className={styles.faq} aria-labelledby="haeufige-fragen">
            <div className={`${styles.container} ${styles.faqGrid}`}>
              <h2 id="haeufige-fragen">Häufige Fragen</h2>
              <div className={styles.faqList}>
                {sleepFaq.map(({ question, answer, link }, index) => (
                  <details key={question} open={index === 0}>
                    <summary>{question}</summary>
                    <p>{answer}</p>
                    {link ? <p><a href={link.href}>{link.label}</a></p> : null}
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section id="schlafprobleme-kontakt" className={styles.final} aria-label="Infogespräch anfragen">
            <div className={`${styles.container} ${styles.finalContact}`}>
              <ContactChoices
                topic="Kinesiologie"
                heading="Lass uns herausfinden, ob Kinesiologie zu dir passt."
                description="Im kostenlosen, unverbindlichen Infogespräch besprechen wir deine Schlafprobleme. Ich erkläre dir, wie eine kinesiologische Sitzung abläuft."
                whatsappMessage={whatsappMessage}
              />
              <p className={styles.medicalNote}>
                <em>
                  Hinweis: Der kinesiologische Muskeltest ist keine medizinische Diagnose. Bei
                  anhaltenden Schlafproblemen ist eine ärztliche Abklärung sinnvoll.
                </em>
              </p>
            </div>
          </section>
        </main>
        <DesignFooter />
      </div>
    </>
  );
}
