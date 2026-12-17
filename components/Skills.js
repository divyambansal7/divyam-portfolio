"use client";

import {
  Braces,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  Layout,
  Palette,
  Server,
  Terminal,
  Zap,
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import MotionReveal from "./MotionReveal";
import styles from "./Skills.module.css";

const GROUP_ICONS = {
  Code2,
  Layout,
  Server,
  Database,
};

const SKILL_ICONS = {
  "C++": Terminal,
  JavaScript: Braces,
  Python: Code2,
  SQL: Database,
  HTML: Globe,
  CSS: Palette,
  "React.js": Layers,
  "Next.js": Zap,
  "Node.js": Server,
  FastAPI: Zap,
  MongoDB: Database,
  Git: GitBranch,
  GitHub: Code2,
  "Scikit-learn": Cpu,
  "Microsoft Excel": FileSpreadsheet,
};

export default function Skills() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="section">
      <div className="container">
        <MotionReveal>
          <div className="section-header">
            <span className="section-eyebrow">02 / Capabilities</span>
            <h2 className="section-title">{skills.heading}</h2>
          </div>
        </MotionReveal>

        <div className={styles.grid}>
          {skills.groups.map((group, idx) => {
            const GroupIcon = GROUP_ICONS[group.icon] || Code2;
            return (
              <MotionReveal key={group.title} delay={idx * 0.06}>
                <div className={styles.card}>
                  <div className={styles.cardHeader}>
                    <div className={styles.groupIcon} aria-hidden="true">
                      <GroupIcon size={18} strokeWidth={1.75} />
                    </div>
                    <h3 className={styles.groupTitle}>{group.title}</h3>
                  </div>

                  <ul className={styles.skillList}>
                    {group.items.map((skill) => {
                      const SkillIcon = SKILL_ICONS[skill] || Code2;
                      return (
                        <li key={skill} className={styles.skillItem}>
                          <SkillIcon
                            size={15}
                            strokeWidth={1.75}
                            className={styles.skillIcon}
                            aria-hidden="true"
                          />
                          <span>{skill}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
