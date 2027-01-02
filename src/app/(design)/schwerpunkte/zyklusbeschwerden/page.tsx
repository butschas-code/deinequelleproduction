import type { Metadata } from "next";
import { TopicLandingPage } from "@/components/landing";
import { zyklusbeschwerdenLanding } from "@/data/landingPages";

export const metadata: Metadata = {
  title: "Kinesiologie bei Zyklusbeschwerden in Adligenswil",
  description:
    "Kinesiologie bei Zyklusbeschwerden, PMS und schmerzhafter Mens in Adligenswil bei Luzern. Lerne Claudia Dimmler in einem kostenlosen Infogespräch kennen.",
  alternates: { canonical: zyklusbeschwerdenLanding.canonicalPath },
};

export default function ZyklusbeschwerdenLandingPage() {
  return <TopicLandingPage data={zyklusbeschwerdenLanding} />;
}
