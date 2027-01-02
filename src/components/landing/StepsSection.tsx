import { ContactChoices, type ContactTopic } from "@/components/contact/ContactChoices";
import type { LandingStepItem, LandingTheme } from "./types";
import styles from "./TopicLanding.module.css";

type StepsSectionProps = {
  id: string;
  heading?: string;
  contactHeading?: string;
  steps: LandingStepItem[];
  theme: LandingTheme;
  contactTopic: ContactTopic;
  whatsappMessage: string;
};

export function StepsSection({
  id,
  heading = "So geht es weiter",
  contactHeading = "Infogespräch vereinbaren",
  steps,
  theme,
  contactTopic,
  whatsappMessage,
}: StepsSectionProps) {
  const headingId = `${id}-kennenlerngespraech`;

  return (
    <section className={styles.stepsSection} aria-labelledby={headingId}>
      <div className={styles.container}>
        <h2 id={headingId}>{heading}</h2>
        <ol className={styles.steps} role="list">
          {steps.map(({ title, text }, index) => (
            <li key={title}>
              <span className={styles.stepNumber} aria-hidden="true">
                {index + 1}
              </span>
              <div>
                <h3>{title}</h3>
                {Array.isArray(text) ? (
                  text.map((paragraph) => <p key={paragraph}>{paragraph}</p>)
                ) : (
                  <p>{text}</p>
                )}
              </div>
            </li>
          ))}
        </ol>
        <div className={styles.stepsContact}>
          <ContactChoices
            topic={contactTopic}
            theme={theme}
            heading={contactHeading}
            showIntro={false}
            whatsappMessage={whatsappMessage}
          />
        </div>
      </div>
    </section>
  );
}
