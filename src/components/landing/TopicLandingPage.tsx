import { DesignChromePortal } from "@/components/deinequelle/DesignChromePortal";
import { DesignNav } from "@/components/deinequelle/DesignNav";
import { DesignFooter } from "@/components/deinequelle/DesignPage";
import { ApproachSection } from "./ApproachSection";
import { ClaudiaProfileSection } from "./ClaudiaProfileSection";
import { FaqSection } from "./FaqSection";
import { FinalCtaSection } from "./FinalCtaSection";
import { LearnMoreSection } from "./LearnMoreSection";
import { MethodSection } from "./MethodSection";
import { StepsSection } from "./StepsSection";
import { TopicHero } from "./TopicHero";
import type { TopicLandingData } from "./types";
import styles from "./TopicLanding.module.css";

type TopicLandingPageProps = {
  data: TopicLandingData;
};

export function TopicLandingPage({ data }: TopicLandingPageProps) {
  return (
    <>
      <DesignChromePortal>
        <DesignNav />
      </DesignChromePortal>

      <div className="deinequelle-design-page">
        <main className={styles.landing} data-theme={data.theme}>
          <TopicHero
            id={data.id}
            theme={data.theme}
            contactTopic={data.contactTopic}
            whatsappMessage={data.whatsappMessage}
            data={data.hero}
          />

          <ApproachSection id={data.id} data={data.approach} />

          <StepsSection
            id={data.id}
            heading={data.conversationStepsHeading}
            contactHeading={data.conversationStepsContactHeading}
            steps={data.conversationSteps}
            theme={data.theme}
            contactTopic={data.contactTopic}
            whatsappMessage={data.whatsappMessage}
          />

          {data.method ? <MethodSection id={data.id} data={data.method} /> : null}

          <ClaudiaProfileSection id={data.id} data={data.profile} />

          {data.learnMore ? <LearnMoreSection id={data.id} data={data.learnMore} /> : null}

          <FaqSection id={data.id} heading={data.faqHeading} items={data.faq} />

          <FinalCtaSection
            id={data.id}
            theme={data.theme}
            contactTopic={data.contactTopic}
            whatsappMessage={data.whatsappMessage}
            data={data.finalCta}
          />
        </main>
        <DesignFooter />
      </div>
    </>
  );
}
