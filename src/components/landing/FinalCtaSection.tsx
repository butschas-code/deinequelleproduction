import { ContactChoices, type ContactTopic } from "@/components/contact/ContactChoices";
import type { LandingFinalCtaData, LandingTheme } from "./types";
import styles from "./TopicLanding.module.css";

type FinalCtaSectionProps = {
  id: string;
  theme: LandingTheme;
  contactTopic: ContactTopic;
  whatsappMessage: string;
  data: LandingFinalCtaData;
};

export function FinalCtaSection({ id, theme, contactTopic, whatsappMessage, data }: FinalCtaSectionProps) {
  return (
    <section id={`${id}-kontakt`} className={styles.final} aria-label="Infogespräch anfragen">
      <div className={`${styles.container} ${styles.finalContact}`}>
        <ContactChoices
          topic={contactTopic}
          theme={theme}
          heading={data.heading}
          description={data.description}
          whatsappMessage={whatsappMessage}
        />
        <p className={styles.medicalNote}>
          <em>{data.medicalNote}</em>
        </p>
      </div>
    </section>
  );
}
