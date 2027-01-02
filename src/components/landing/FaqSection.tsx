import Link from "next/link";
import type { LandingFaqItem, LandingFaqLink } from "./types";
import styles from "./TopicLanding.module.css";

type FaqSectionProps = {
  id: string;
  heading?: string;
  items: LandingFaqItem[];
};

function FaqLink({ link }: { link: LandingFaqLink }) {
  const isExternal = link.external ?? /^https?:\/\//.test(link.href);

  if (isExternal) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    );
  }

  return <Link href={link.href}>{link.label}</Link>;
}

export function FaqSection({ id, heading = "Häufige Fragen", items }: FaqSectionProps) {
  const headingId = `${id}-haeufige-fragen`;

  return (
    <section className={styles.faq} aria-labelledby={headingId}>
      <div className={`${styles.container} ${styles.faqGrid}`}>
        <h2 id={headingId}>{heading}</h2>
        <div className={styles.faqList}>
          {items.map(({ question, answer, link, blocks }, index) => (
            <details key={question} open={index === 0}>
              <summary>{question}</summary>
              {answer ? <p>{answer}</p> : null}
              {link ? (
                <p>
                  <FaqLink link={link} />
                </p>
              ) : null}
              {blocks
                ? blocks.map((block) => (
                    <div key={block.heading ?? block.text} className={styles.faqBlock}>
                      {block.heading ? <p className={styles.faqBlockHeading}>{block.heading}</p> : null}
                      <p>{block.text}</p>
                      {block.link ? (
                        <p>
                          <FaqLink link={block.link} />
                        </p>
                      ) : null}
                    </div>
                  ))
                : null}
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
