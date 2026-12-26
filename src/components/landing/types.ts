import type { ContactTopic } from "@/components/contact/ContactChoices";

export type LandingTheme = "sage" | "wine" | "warm" | "blue";

export type LandingStepItem = {
  title: string;
  text: string;
};

export type LandingFaqItem = {
  question: string;
  answer: string;
  link?: {
    href: string;
    label: string;
  };
};

export type LandingHeroData = {
  eyebrow: string;
  titlePrefix: string;
  titleEmphasis: string;
  lead: string[];
  contactHeading: string;
  contactDescription: string;
  image: {
    src: string;
    alt: string;
    objectPosition?: string;
    objectPositionMobile?: string;
  };
};

export type LandingApproachData = {
  triedHeading: string;
  triedItems: string[];
  triedClosing: string;
  approachHeading: string;
  approachText: string;
};

export type LandingMethodData = {
  heading?: string;
  intro?: string;
  stepsHeading?: string;
  steps: [LandingStepItem, LandingStepItem, LandingStepItem];
};

export type LandingProfileCredential = {
  label: string;
  value: string;
};

export type LandingProfileData = {
  heading: string;
  bio: string;
  desktopImage: string;
  mobileImage: string;
  imageAlt: string;
  credentials: LandingProfileCredential[];
};

export type LandingLearnMoreData = {
  eyebrow?: string;
  heading: string;
  description: string;
  ctaLabel: string;
  href: string;
};

export type LandingFinalCtaData = {
  heading: string;
  description: string;
  medicalNote: string;
};

export type TopicLandingData = {
  id: string;
  canonicalPath: string;
  theme: LandingTheme;
  contactTopic: ContactTopic;
  whatsappMessage: string;
  hero: LandingHeroData;
  approach: LandingApproachData;
  conversationStepsHeading?: string;
  conversationStepsContactHeading?: string;
  conversationSteps: LandingStepItem[];
  method: LandingMethodData;
  profile: LandingProfileData;
  learnMore?: LandingLearnMoreData;
  faqHeading?: string;
  faq: LandingFaqItem[];
  finalCta: LandingFinalCtaData;
};
