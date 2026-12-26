import type { CSSProperties } from "react";
import Image from "next/image";
import { ContactChoices, type ContactTopic } from "@/components/contact/ContactChoices";
import type { LandingHeroData, LandingTheme } from "./types";
import styles from "./TopicLanding.module.css";

type TopicHeroProps = {
  id: string;
  theme: LandingTheme;
  contactTopic: ContactTopic;
  whatsappMessage: string;
  data: LandingHeroData;
};

export function TopicHero({ id, theme, contactTopic, whatsappMessage, data }: TopicHeroProps) {
  const titleId = `${id}-titel`;
  const visualStyle = {
    "--hero-object-position": data.image.objectPosition ?? "50% 50%",
    "--hero-object-position-mobile": data.image.objectPositionMobile ?? data.image.objectPosition ?? "50% 50%",
  } as CSSProperties;

  return (
    <section className={styles.hero} aria-labelledby={titleId}>
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div>
          <p className={styles.eyebrow}>{data.eyebrow}</p>
          <h1 id={titleId}>
            {data.titlePrefix} <em>{data.titleEmphasis}</em>
          </h1>
          <div className={styles.lead}>
            {data.lead.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className={styles.heroContact}>
            <ContactChoices
              topic={contactTopic}
              theme={theme}
              heading={data.contactHeading}
              description={data.contactDescription}
              whatsappMessage={whatsappMessage}
            />
          </div>
        </div>
        <div className={styles.heroVisual} style={visualStyle}>
          <Image
            src={data.image.src}
            alt={data.image.alt}
            fill
            preload
            sizes="(max-width: 640px) 95vw, (max-width: 1050px) 40vw, 560px"
          />
        </div>
      </div>
    </section>
  );
}
