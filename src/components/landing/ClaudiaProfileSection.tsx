import Image from "next/image";
import type { LandingProfileData } from "./types";
import styles from "./TopicLanding.module.css";

type ClaudiaProfileSectionProps = {
  id: string;
  data: LandingProfileData;
};

export function ClaudiaProfileSection({ id, data }: ClaudiaProfileSectionProps) {
  const headingId = `${id}-claudia-dimmler`;

  return (
    <section className={styles.profile} aria-labelledby={headingId}>
      <picture className={styles.profilePicture}>
        <source media="(max-width: 767px)" srcSet={data.mobileImage} width={960} height={720} />
        <Image
          src={data.desktopImage}
          alt={data.imageAlt}
          width={1672}
          height={941}
          className={styles.portrait}
          unoptimized
        />
      </picture>
      <div className={`${styles.container} ${styles.profileInner}`}>
        <div className={styles.profileCopy}>
          {data.eyebrow ? <p className={styles.profileEyebrow}>{data.eyebrow}</p> : null}
          <h2 id={headingId}>{data.heading}</h2>
          <div className={styles.profileStory}>
            {data.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {data.closing ? <p className={styles.profileClosing}>{data.closing}</p> : null}
          </div>
          {data.credentials && data.credentials.length > 0 ? (
            <dl className={styles.credentials}>
              {data.credentials.map(({ label, value }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>
      </div>
    </section>
  );
}
