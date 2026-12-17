"use client";

import { Compass, GraduationCap, Layers } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import MotionReveal from "./MotionReveal";
import styles from "./About.module.css";

const ICON_MAP = {
  GraduationCap,
  Layers,
  Compass,
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <MotionReveal>
          <div className="section-header">
            <span className="section-eyebrow">01 / About</span>
            <h2 className="section-title">{about.heading}</h2>
          </div>
        </MotionReveal>

        <div className={styles.layout}>
          <MotionReveal delay={0.05} className={styles.narrativeCol}>
            <p className={styles.description}>{about.description}</p>
          </MotionReveal>

          <MotionReveal delay={0.12} className={styles.highlightsCol}>
            {about.highlights.map((item) => {
              const IconComponent = ICON_MAP[item.icon] || Layers;
              return (
                <div key={item.label} className={styles.highlightCard}>
                  <div className={styles.iconWrap} aria-hidden="true">
                    <IconComponent size={18} strokeWidth={1.75} />
                  </div>
                  <div className={styles.highlightBody}>
                    <h3 className={styles.highlightLabel}>{item.label}</h3>
                    <p className={styles.highlightValue}>{item.value}</p>
                  </div>
                </div>
              );
            })}
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
