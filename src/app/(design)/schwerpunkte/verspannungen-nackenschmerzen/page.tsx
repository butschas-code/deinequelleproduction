import type { Metadata } from "next";
import { TopicLandingPage } from "@/components/landing";
import { verspannungenNackenschmerzenLanding } from "@/data/landingPages";

export const metadata: Metadata = {
  title: "Kinesiologie bei Verspannungen und Nackenschmerzen in Adligenswil & Luzern",
  description:
    "Kinesiologie bei Verspannungen und Nackenschmerzen in Adligenswil und Luzern. Lerne Claudia Dimmler und ihre Arbeitsweise in einem kostenlosen Infogespräch kennen.",
  alternates: { canonical: verspannungenNackenschmerzenLanding.canonicalPath },
};

export default function VerspannungenNackenschmerzenLandingPage() {
  return <TopicLandingPage data={verspannungenNackenschmerzenLanding} />;
}
