import type { LandingFaqItem } from "./types";
import styles from "./TopicLanding.module.css";

type FaqSectionProps = {
  id: string;
  heading?: string;
  items: LandingFaqItem[];
};

export function FaqSection({ id, heading = "Häufige Fragen", items }: FaqSectionProps) {
  const headingId = `${id}-haeufige-fragen`;

  return (
    <section className={styles.faq} aria-labelledby={headingId}>
      <div className={`${styles.container} ${styles.faqGrid}`}>
        <h2 id={headingId}>{heading}</h2>
        <div className={styles.faqList}>
          {items.map(({ question, answer, link }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              <p>{answer}</p>
              {link ? (
                <p>
                  <a href={link.href}>{link.label}</a>
                </p>
              ) : null}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
