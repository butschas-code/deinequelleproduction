import type { Metadata } from "next";
import { DesignChromePortal } from "@/components/deinequelle/DesignChromePortal";
import { DesignNav } from "@/components/deinequelle/DesignNav";
import { PortraitHero, PortraitHeroIntro } from "@/components/home/PortraitHero";
import styles from "@/components/home/PortraitHero.module.css";

export const metadata: Metadata = {
  title: "Portrait Hero Vorschau 2 · DeineQuelle",
  robots: { index: false, follow: false },
};

export default function HeroPreviewTwoPage() {
  return (
    <>
      <DesignChromePortal><DesignNav /></DesignChromePortal>
      <main className={`deinequelle-design-page ${styles.preview} ${styles.coverPreview}`}>
        <PortraitHero cover />
        <PortraitHeroIntro />
      </main>
    </>
  );
}
