import type { Metadata } from "next";
import { TopicLandingPage } from "@/components/landing";
import { schlafproblemeLanding } from "@/data/landingPages";

export const metadata: Metadata = {
  title: "Kinesiologie bei Schlafproblemen in Adligenswil",
  description:
    "Kinesiologie bei Schlafproblemen in Adligenswil bei Luzern. Lerne Claudia Dimmler und ihre Arbeitsweise in einem kostenlosen Infogespräch kennen.",
  alternates: { canonical: schlafproblemeLanding.canonicalPath },
};

export default function SchlafproblemePage() {
  return <TopicLandingPage data={schlafproblemeLanding} />;
}
