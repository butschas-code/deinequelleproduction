import type { Metadata } from "next";
import { TopicLandingPage } from "@/components/landing";
import { kinderwunschLanding } from "@/data/landingPages";

export const metadata: Metadata = {
  title: "Kinesiologie bei Kinderwunsch in Adligenswil",
  description:
    "Kinesiologische Kinderwunschbegleitung in Adligenswil bei Luzern. Stressregulation und emotionale Entlastung, auch begleitend zu IVF oder ICSI. Kostenloses Infogespräch.",
  alternates: { canonical: kinderwunschLanding.canonicalPath },
};

export default function KinderwunschLandingPage() {
  return <TopicLandingPage data={kinderwunschLanding} />;
}
