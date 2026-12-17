"use client";

import Image from "next/image";
import {
  Activity,
  ArrowUpRight,
  Gem,
  Laptop,
} from "lucide-react";
import { GitHubIcon } from "./SocialIcons";
import { portfolioData } from "@/data/portfolio";
import MotionReveal from "./MotionReveal";
import styles from "./Projects.module.css";

const PROJECT_ICONS = {
  smartcare: Activity,
  "laptop-predictor": Laptop,
  "jewelry-store": Gem,
};

function ProjectPreview({ project, hasImage }) {
  const PlaceholderIcon = PROJECT_ICONS[project.id] || Laptop;

  if (hasImage) {
    return (
      <div className={styles.imageWrapper}>
        <Image
          src={project.image}
          alt={project.imageAlt}
          fill
          sizes={
            project.featured
              ? "(max-width: 900px) 100vw, 52vw"
              : "(max-width: 768px) 100vw, 46vw"
          }
          className={styles.projectImage}
        />
      </div>
    );
  }

  const themeClass =
    project.id === "smartcare"
      ? styles.placeholderSmartcare
      : project.id === "laptop-predictor"
      ? styles.placeholderLaptop
      : styles.placeholderJewelry;

  return (
    <div
      className={`${styles.imagePlaceholder} ${themeClass}`}
      role="img"
      aria-label={`${project.title} preview placeholder`}
    >
      <div className={styles.placeholderPattern} aria-hidden="true" />
      <div className={styles.placeholderWindow}>
        <div className={styles.windowDots} aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <div className={styles.placeholderInner}>
          <div className={styles.placeholderBadge}>
            <PlaceholderIcon size={24} strokeWidth={1.7} />
          </div>
          <span className={styles.placeholderTitle}>{project.title}</span>
          <span className={styles.placeholderPath}>{project.image}</span>
        </div>
      </div>
    </div>
  );
}

export default function Projects({ availableImages = {} }) {
  const { projects } = portfolioData;
  const featuredProjects = projects.items.filter((p) => p.featured);
  const secondaryProjects = projects.items.filter((p) => !p.featured);

  return (
    <section id="projects" className="section section-alt">
      <div className="container">
        <MotionReveal>
          <div className="section-header">
            <span className="section-eyebrow">03 / Work</span>
            <h2 className="section-title">{projects.heading}</h2>
          </div>
        </MotionReveal>

        <div className={styles.stack}>
          {featuredProjects.map((project) => (
            <MotionReveal key={project.id} delay={0.05}>
              <article className={styles.featuredCard}>
                <div className={styles.featuredMedia}>
                  <ProjectPreview
                    project={project}
                    hasImage={Boolean(availableImages[project.image])}
                  />
                </div>

                <div className={styles.featuredBody}>
                  <div className={styles.metaRow}>
                    <span className={styles.projectNumber}>
                      {project.number}
                    </span>
                    {project.number === "01" && (
                      <span className={styles.featuredTag}>
                        Featured Project
                      </span>
                    )}
                  </div>

                  <h3 className={styles.projectTitle}>{project.title}</h3>
                  <p className={styles.projectDesc}>{project.description}</p>

                  <ul className={styles.techList} aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li key={tech} className={styles.techTag}>
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {(project.github || project.liveDemo) && (
                    <div className={styles.linksRow}>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkButton}
                        >
                          <GitHubIcon size={16} />
                          <span>View on GitHub</span>
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                      {project.liveDemo && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.linkButtonPrimary}
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            </MotionReveal>
          ))}

          {secondaryProjects.length > 0 && (
            <div className={styles.secondaryGrid}>
              {secondaryProjects.map((project, idx) => (
                <MotionReveal key={project.id} delay={0.08 + idx * 0.06}>
                  <article className={styles.card}>
                    <div className={styles.cardMedia}>
                      <ProjectPreview
                        project={project}
                        hasImage={Boolean(availableImages[project.image])}
                      />
                    </div>

                    <div className={styles.cardBody}>
                      <div className={styles.metaRow}>
                        <span className={styles.projectNumber}>
                          {project.number}
                        </span>
                      </div>

                      <h3 className={styles.projectTitle}>{project.title}</h3>
                      <p className={styles.projectDesc}>{project.description}</p>

                      <ul
                        className={styles.techList}
                        aria-label="Technologies used"
                      >
                        {project.technologies.map((tech) => (
                          <li key={tech} className={styles.techTag}>
                            {tech}
                          </li>
                        ))}
                      </ul>

                      {(project.github || project.liveDemo) && (
                        <div className={styles.linksRow}>
                          {project.github && (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.linkButton}
                            >
                              <GitHubIcon size={16} />
                              <span>View on GitHub</span>
                              <ArrowUpRight size={15} />
                            </a>
                          )}
                          {project.liveDemo && (
                            <a
                              href={project.liveDemo}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={styles.linkButtonPrimary}
                            >
                              <span>Live Demo</span>
                              <ArrowUpRight size={15} />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </MotionReveal>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
