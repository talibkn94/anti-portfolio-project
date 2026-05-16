"use client";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/layout/LoadingScreen";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import FintechSection from "@/components/sections/FintechSection";
import StreamingSection from "@/components/sections/StreamingSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import SystemDesignSection from "@/components/sections/SystemDesignSection";
import GitHubMetrics from "@/components/sections/GitHubMetrics";
import CertificationsSection from "@/components/sections/CertificationsSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Home() {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      <AnimatePresence>
        {!loaded && <LoadingScreen onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <Navbar />
          <main>
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ExperienceSection />
            <FintechSection />
            <StreamingSection />
            <ProjectsSection />
            <SystemDesignSection />
            <GitHubMetrics />
            <CertificationsSection />
            <ContactSection />
          </main>
          <Footer />
        </>
      )}
    </>
  );
}
