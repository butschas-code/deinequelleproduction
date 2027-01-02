import Link from "next/link";
import type { LandingMethodData } from "./types";
import styles from "./TopicLanding.module.css";

type MethodSectionProps = {
  id: string;
  data: LandingMethodData;
};

export function MethodSection({ id, data }: MethodSectionProps) {
  const headingId = `${id}-kinesiologie-ansatz`;

  return (
    <section className={styles.method} aria-labelledby={headingId}>
      <div className={styles.container}>
        <div className={styles.methodHeader}>
          <h2 id={headingId}>{data.heading ?? "Was macht Kinesiologie besonders?"}</h2>
          <div className={styles.methodIntroCopy}>
            <p>
              {data.intro ??
                "In der Kinesiologie nutzen wir den Muskeltest als körpereigenes Rückmeldesystem, um unbewusste Stress- und Belastungsmuster sichtbar zu machen."}
            </p>
            <Link href={data.moreHref ?? "/leistungen/kinesiologie"} className={styles.methodMoreLink}>
              <span>{data.moreLabel ?? "Mehr darüber, was Kinesiologie ist"}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <ul className={styles.methodList} role="list">
          {data.steps.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
