import type { Metadata } from "next";
import { DesignChromePortal } from "@/components/deinequelle/DesignChromePortal";
import { DesignNav } from "@/components/deinequelle/DesignNav";
import { PortraitHero, PortraitHeroIntro } from "@/components/home/PortraitHero";
import styles from "@/components/home/PortraitHero.module.css";
import { loadDesignHomeBody, splitDesignChrome } from "@/lib/deinequelle/loadDesignHomeBody";

export const metadata: Metadata = {
  title: "DeineQuelle · Kinesiologie & Yoga · Adligenswil",
  description:
    "Claudia Dimmler begleitet Kinder, Jugendliche und Erwachsene mit Kinesiologie und Yoga in Adligenswil zu mehr innerer Balance.",
};

export default function HomePage() {
  const { content } = splitDesignChrome(loadDesignHomeBody());
  const sectionsStart = content.indexOf('<section id="kinesiologie">');

  if (sectionsStart === -1) {
    throw new Error("Could not locate the homepage service sections.");
  }

  return (
    <>
      <DesignChromePortal>
        <DesignNav />
      </DesignChromePortal>
      <main className={`deinequelle-design-page deinequelle-home-page ${styles.preview} ${styles.coverPreview}`}>
        <PortraitHero cover />
        <PortraitHeroIntro />
        <div dangerouslySetInnerHTML={{ __html: content.slice(sectionsStart) }} />
      </main>
    </>
  );
}
