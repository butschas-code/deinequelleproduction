import type { LandingApproachData } from "./types";
import styles from "./TopicLanding.module.css";

type ApproachSectionProps = {
  id: string;
  data: LandingApproachData;
};

export function ApproachSection({ id, data }: ApproachSectionProps) {
  const triedId = `${id}-schon-versucht`;
  const approachId = `${id}-besonderer-ansatz`;

  return (
    <div className={`${styles.container} ${styles.approach}`}>
      <section className={styles.triedPanel} aria-labelledby={triedId}>
        <h2 id={triedId}>{data.triedHeading}</h2>
        <ul className={styles.remedies} role="list">
          {data.triedItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p>{data.triedClosing}</p>
      </section>
      <section className={styles.approachPanel} aria-labelledby={approachId}>
        <h2 id={approachId}>{data.approachHeading}</h2>
        <p>{data.approachText}</p>
      </section>
    </div>
  );
}
