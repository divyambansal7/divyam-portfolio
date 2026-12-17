"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Mail, User } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { portfolioData } from "@/data/portfolio";
import styles from "./Hero.module.css";

export default function Hero({ hasProfileImage = false }) {
  const prefersReducedMotion = useReducedMotion();
  const { personal, socials } = portfolioData;

  const animProps = (delay = 0) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 16 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.52, delay, ease: [0.22, 1, 0.36, 1] },
        };

  return (
    <section id="home" className={styles.hero}>
      <div className={styles.backdrop} aria-hidden="true" />
      <div className={`container ${styles.grid}`}>
        <div className={styles.content}>
          <motion.div className={styles.eyebrowPill} {...animProps(0)}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>{personal.heroLabel}</span>
          </motion.div>

          <motion.h1 className={styles.heading} {...animProps(0.07)}>
            Building{" "}
            <span className={styles.headingAccent}>Digital Experiences</span>{" "}
            Through Code.
          </motion.h1>

          <motion.p className={styles.intro} {...animProps(0.14)}>
            {personal.heroIntro}
          </motion.p>

          <motion.div className={styles.actions} {...animProps(0.21)}>
            <a href="#projects" className={styles.primaryBtn}>
              <span>Explore My Work</span>
              <ArrowDownRight size={17} />
            </a>
            <a href="#contact" className={styles.secondaryBtn}>
              Let&apos;s Connect
            </a>
          </motion.div>

          <motion.div className={styles.socials} {...animProps(0.28)}>
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub profile"
              title="GitHub"
            >
              <GitHubIcon size={18} />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn profile"
              title="LinkedIn"
            >
              <LinkedInIcon size={18} />
            </a>
            {personal.email ? (
              <a
                href={`mailto:${personal.email}`}
                className={styles.socialLink}
                aria-label="Send email"
                title={personal.email}
              >
                <Mail size={18} />
              </a>
            ) : (
              <a
                href="#contact"
                className={styles.socialLink}
                aria-label="Contact details"
                title="Contact"
              >
                <Mail size={18} />
              </a>
            )}
          </motion.div>
        </div>

        <motion.div className={styles.mediaCol} {...animProps(0.15)}>
          <div className={styles.portraitWrap}>
            <div className={styles.portraitBackdrop} aria-hidden="true" />
            <div className={styles.portraitFrame}>
              {hasProfileImage ? (
                <Image
                  src={personal.profileImage}
                  alt={`${personal.name} portrait`}
                  fill
                  priority
                  sizes="(max-width: 767px) 86vw, (max-width: 1024px) 42vw, 380px"
                  className={styles.portraitImage}
                />
              ) : (
                <div
                  className={styles.portraitPlaceholder}
                  role="img"
                  aria-label="Profile photograph placeholder"
                >
                  <div className={styles.placeholderGrid} aria-hidden="true" />
                  <div className={styles.placeholderContent}>
                    <div className={styles.placeholderIcon}>
                      <User size={34} strokeWidth={1.6} />
                    </div>
                    <span className={styles.placeholderName}>
                      {personal.name}
                    </span>
                    <span className={styles.placeholderRole}>
                      Software Developer
                    </span>
                    <span className={styles.placeholderHint}>
                      /images/profile.jpg
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
