"use client";

import { GraduationCap } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import MotionReveal from "./MotionReveal";
import styles from "./Education.module.css";

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="section">
      <div className="container">
        <MotionReveal>
          <div className="section-header">
            <span className="section-eyebrow">04 / Academic</span>
            <h2 className="section-title">{education.heading}</h2>
          </div>
        </MotionReveal>

        <div className={styles.timeline}>
          {education.items.map((item) => (
            <MotionReveal key={item.degree} delay={0.06}>
              <div className={styles.card}>
                <div className={styles.left}>
                  <div className={styles.iconBox} aria-hidden="true">
                    <GraduationCap size={20} strokeWidth={1.75} />
                  </div>
                  <div className={styles.details}>
                    <h3 className={styles.degree}>{item.degree}</h3>
                    <p className={styles.institution}>{item.institution}</p>
                  </div>
                </div>

                <div className={styles.right}>
                  <span className={styles.statusPill}>{item.status}</span>
                  <div className={styles.cgpaBlock}>
                    <span className={styles.cgpaLabel}>
                      {item.scoreLabel || "CGPA"}
                    </span>
                    <span className={styles.cgpaValue}>
                      {item.scoreValue || item.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
