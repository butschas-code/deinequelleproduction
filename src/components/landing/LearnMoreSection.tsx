import Link from "next/link";
import type { LandingLearnMoreData } from "./types";
import styles from "./TopicLanding.module.css";

type LearnMoreSectionProps = {
  id: string;
  data: LandingLearnMoreData;
};

export function LearnMoreSection({ id, data }: LearnMoreSectionProps) {
  const headingId = `${id}-mehr-erfahren`;

  return (
    <section className={styles.learnMoreSection} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.learnMoreCard}>
          <div className={styles.learnMoreCopy}>
            {data.eyebrow ? <p className={styles.learnMoreEyebrow}>{data.eyebrow}</p> : null}
            <h2 id={headingId}>{data.heading}</h2>
            <p>{data.description}</p>
          </div>
          <Link href={data.href} className={styles.learnMoreLink}>
            <span>{data.ctaLabel}</span>
            <span className={styles.learnMoreArrow} aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
