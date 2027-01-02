"use client";

import { usePathname } from "next/navigation";
import { ContactAction } from "./ContactAction";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { site } from "@/data/site";
import styles from "./MobileStickyActions.module.css";

function getThemeForPath(pathname: string): "wine" | "blue" | undefined {
  if (
    pathname.startsWith("/leistungen/kinderwunsch") ||
    pathname.startsWith("/schwerpunkte/kinderwunsch") ||
    pathname.startsWith("/schwerpunkte/zyklusbeschwerden")
  ) {
    return "wine";
  }
  if (pathname.startsWith("/leistungen/sport-kinesiologie")) {
    return "blue";
  }
  return undefined;
}

export function MobileStickyActions() {
  const pathname = usePathname() ?? "";

  if (pathname === "/danke") {
    return null;
  }

  const theme = getThemeForPath(pathname);

  return (
    <div
      className={styles.bar}
      data-mobile-sticky-actions
      data-theme={theme}
      role="region"
      aria-label="Schnellkontakt"
    >
      <div className={styles.inner}>
        <ContactAction
          href={site.infoConversationHref}
          className={`${styles.button} ${styles.primary}`}
        >
          <span className={styles.label}>Kostenfreies Infogespräch</span>
          <span className={styles.arrow} aria-hidden="true">
            ↗
          </span>
        </ContactAction>
        <a
          href={site.whatsappUrl}
          className={`${styles.button} ${styles.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className={styles.icon} />
          <span className={styles.label}>Fragen direkt per WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
