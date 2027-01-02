import Link from "next/link";
import type { LandingMethodData } from "./types";
import styles from "./TopicLanding.module.css";

type MethodSectionProps = {
  id: string;
  data: LandingMethodData;
};

export function MethodSection({ id, data }: MethodSectionProps) {
  const headingId = `${id}-kinesiologie-ansatz`;
  const stepsHeadingId = `${id}-gemeinsame-arbeit`;

  return (
    <section className={styles.method} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.methodHeader}>
          <h2 id={headingId}>{data.heading ?? "Was macht Kinesiologie besonders?"}</h2>
          <div className={styles.methodIntroCopy}>
            <p>
              {data.intro ??
                "In der Kinesiologie verstehen wir den Muskeltest als eine Art Sprache des Körpers. Er dient als Rückmeldesystem, um mögliche unbewusste Muster und Belastungen zu erkunden."}
            </p>
            <Link href={data.moreHref ?? "/leistungen/kinesiologie"} className={styles.methodMoreLink}>
              <span>{data.moreLabel ?? "Mehr darüber, was Kinesiologie ist"}</span>
              <span className={styles.methodMoreArrow} aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <div className={styles.methodBody}>
          <h3 id={stepsHeadingId} className={styles.methodIntro}>
            {data.stepsHeading ?? "So arbeiten wir gemeinsam"}
          </h3>
          <ul className={styles.methodList} role="list" aria-labelledby={stepsHeadingId}>
            {data.steps.map(({ title, text }) => (
              <li key={title}>
                <h4>{title}</h4>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
