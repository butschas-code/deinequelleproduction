import { ContactAction } from "./ContactAction";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { site } from "@/data/site";
import styles from "./ContactChoices.module.css";

const headings = {
  Kinesiologie: "Fragen zur Kinesiologie oder Ersttermin?",
  Yoga: "Fragen zu Yoga oder deiner ersten Lektion?",
  Kinderwunsch: "Fragen zur Kinderwunschbegleitung?",
  Sportkinesiologie: "Fragen zur Sport-Kinesiologie?",
} as const;

const descriptions: Partial<Record<ContactTopic, string>> = {
  Yoga: "Ich beantworte deine Fragen gerne über das Kontaktformular oder per WhatsApp.",
};

export type ContactTopic = keyof typeof headings;
export type ContactTheme = "sage" | "wine" | "blue" | "warm";

type ContactChoicesProps = {
  topic: ContactTopic;
  theme?: ContactTheme;
  heading?: string;
  description?: string;
  showIntro?: boolean;
  whatsappMessage?: string;
  includeBooking?: boolean;
};

export function ContactChoices({
  topic,
  theme,
  heading = headings[topic],
  description = descriptions[topic] ?? "Ich beantworte deine Fragen gerne im Gespräch, über das Kontaktformular oder per WhatsApp.",
  showIntro = true,
  whatsappMessage,
  includeBooking = topic !== "Yoga",
}: ContactChoicesProps) {
  const resolvedTheme =
    theme === "sage"
      ? undefined
      : (theme ?? (topic === "Kinderwunsch" ? "wine" : topic === "Sportkinesiologie" ? "blue" : undefined));
  const whatsappHref = whatsappMessage
    ? `${site.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`
    : site.whatsappUrl;

  return (
    <div className={styles.panel} role="group" aria-label={heading} data-theme={resolvedTheme}>
      {showIntro && (
        <>
          <h2 className={styles.heading}>{heading}</h2>
          <p className={styles.description}>{description}</p>
        </>
      )}
      <div className={`${styles.actions}${!includeBooking ? ` ${styles.actionsTwo}` : ""}`}>
        <ContactAction href={site.infoConversationHref} className={`${styles.button} ${styles.primary}`}>
          <span className={styles.label}>Kostenfreies Infogespräch</span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </ContactAction>
        <a href={whatsappHref} className={`${styles.button} ${styles.whatsapp}`} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon className={styles.icon} />
          <span className={styles.copy}>
            <span className={styles.label}>Fragen direkt per WhatsApp</span>
            <span className={styles.phone}>{site.phoneIntl}</span>
          </span>
          <span className={styles.arrow} aria-hidden="true">↗</span>
        </a>
        {includeBooking && (
          <a href={site.bookingUrl} className={`${styles.button} ${styles.booking}`} target="_blank" rel="noopener noreferrer">
            <span className={styles.label}>Online Termin buchen</span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  );
}
