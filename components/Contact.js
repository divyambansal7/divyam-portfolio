"use client";

import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./SocialIcons";
import { portfolioData } from "@/data/portfolio";
import MotionReveal from "./MotionReveal";
import styles from "./Contact.module.css";

export default function Contact() {
  const { contact, personal, socials } = portfolioData;
  const emailList =
    personal.emails && personal.emails.length > 0
      ? personal.emails
      : personal.email
      ? [personal.email]
      : [];

  return (
    <section id="contact" className="section">
      <div className="container">
        <MotionReveal>
          <div className={styles.wrapper}>
            <div className={styles.introCol}>
              <span className="section-eyebrow">05 / Contact</span>
              <h2 className="section-title">{contact.heading}</h2>
              <p className={styles.description}>{contact.description}</p>
            </div>

            <div className={styles.channelsCol}>
              {emailList.map((emailAddress) => (
                <a
                  key={emailAddress}
                  href={`mailto:${emailAddress}`}
                  className={styles.channelCard}
                >
                  <div className={styles.channelLeft}>
                    <div className={styles.iconWrap} aria-hidden="true">
                      <Mail size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className={styles.channelLabel}>Email</span>
                      <p className={styles.channelValue}>{emailAddress}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={17} className={styles.arrow} />
                </a>
              ))}

              {personal.phone && (
                <a
                  href={`tel:${personal.phone}`}
                  className={styles.channelCard}
                >
                  <div className={styles.channelLeft}>
                    <div className={styles.iconWrap} aria-hidden="true">
                      <Phone size={18} strokeWidth={1.75} />
                    </div>
                    <div>
                      <span className={styles.channelLabel}>Mobile</span>
                      <p className={styles.channelValue}>{personal.phone}</p>
                    </div>
                  </div>
                  <ArrowUpRight size={17} className={styles.arrow} />
                </a>
              )}

              <a
                href={socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelCard}
              >
                <div className={styles.channelLeft}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    <LinkedInIcon size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <span className={styles.channelLabel}>LinkedIn</span>
                    <p className={styles.channelValue}>
                      linkedin.com/in/divyam-bansal-34a452428
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={17} className={styles.arrow} />
              </a>

              <a
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.channelCard}
              >
                <div className={styles.channelLeft}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    <GitHubIcon size={18} strokeWidth={1.75} />
                  </div>
                  <div>
                    <span className={styles.channelLabel}>GitHub</span>
                    <p className={styles.channelValue}>
                      github.com/divyambansal7
                    </p>
                  </div>
                </div>
                <ArrowUpRight size={17} className={styles.arrow} />
              </a>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
