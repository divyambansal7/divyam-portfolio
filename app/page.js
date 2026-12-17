import { Suspense } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { portfolioData } from "@/data/portfolio";
import { checkPublicImages } from "@/lib/images";

export default function Home() {
  const imagePaths = [
    portfolioData.personal.profileImage,
    ...portfolioData.projects.items.map((project) => project.image),
  ];

  const availableImages = checkPublicImages(imagePaths);

  return (
    <>
      <Navbar />
      <main>
        <Hero
          hasProfileImage={Boolean(
            availableImages[portfolioData.personal.profileImage]
          )}
        />
        <About />
        <Skills />
        <Projects availableImages={availableImages} />
        <Education />
        <div className="container">
          <div className="section-divider" />
        </div>
        <Contact />
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </>
  );
}
