import type { Metadata } from "next";
import { TopicLandingPage } from "@/components/landing";
import { nackenschmerzenLanding } from "@/data/landingPages";

export const metadata: Metadata = {
  title: "Kinesiologie bei Nackenschmerzen in Adligenswil",
  description:
    "Kinesiologie bei Nackenschmerzen und Verspannungen in Adligenswil bei Luzern. Lerne Claudia Dimmler und ihre Arbeitsweise in einem kostenlosen Infogespräch kennen.",
  alternates: { canonical: nackenschmerzenLanding.canonicalPath },
};

export default function NackenschmerzenLandingPage() {
  return <TopicLandingPage data={nackenschmerzenLanding} />;
}
