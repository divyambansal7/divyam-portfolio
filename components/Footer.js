"use client";

import { portfolioData } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import styles from "./Footer.module.css";

export default function Footer() {
  const { personal, socials } = portfolioData;
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.left}>
          <span className={styles.name}>{personal.name}</span>
          <span className={styles.dot} aria-hidden="true">
            ·
          </span>
          <span className={styles.copyright}>
            &copy; {currentYear} {personal.name}
          </span>
        </div>

        <p className={styles.tagline}>Designed &amp; Built with care.</p>

        <div className={styles.links}>
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="GitHub"
          >
            <GitHubIcon size={16} />
            <span>GitHub</span>
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
            aria-label="LinkedIn"
          >
            <LinkedInIcon size={16} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
