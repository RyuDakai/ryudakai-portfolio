"use client";

import { useState } from "react";
import type { ProjectCaseStudy } from "@/lib/portfolio-data";
import { IntroCurtain } from "@/components/visuals/IntroCurtain";
import { SpatialCopperField } from "@/components/visuals/SpatialCopperField";
import { MagneticCursor } from "@/components/visuals/MagneticCursor";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollRail } from "@/components/layout/ScrollRail";
import { HeroSection } from "@/components/sections/HeroSection";
import { ManifestoBand } from "@/components/sections/ManifestoBand";
import { CraftLabSection } from "@/components/sections/CraftLabSection";
import { ProjectsShowcase } from "@/components/sections/ProjectsShowcase";
import { ArchitectureSection } from "@/components/sections/ArchitectureSection";
import { TrajectorySection } from "@/components/sections/TrajectorySection";
import { ContactSection } from "@/components/sections/ContactSection";
import { Footer } from "@/components/layout/Footer";
import { ProjectDrawer } from "@/components/sections/ProjectDrawer";
import { CommandPalette } from "@/components/ui/CommandPalette";

export function PortfolioExperience() {
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-obsidian text-cream">
      {/* Subtle architectural film grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[5] atelier-grain"
      />

      {/* Ambient Full-Screen Three.js GLSL Copper Topography + Click Shockwave */}
      <SpatialCopperField />

      {/* One-time Editorial Intro Curtain */}
      <IntroCurtain />

      {/* Precision Magnetic Cursor (Desktop only) */}
      <MagneticCursor />

      {/* Fixed Obsidian Navigation */}
      <Navbar onOpenCommand={() => setCommandOpen(true)} />

      {/* Right-Edge Act Progress Ruler (xl+) */}
      <ScrollRail />

      {/* Main Content Flow */}
      <main id="main-content" className="relative z-10">
        <HeroSection />
        <ManifestoBand />
        <CraftLabSection />
        <ProjectsShowcase onSelectProject={setSelectedProject} />
        <ArchitectureSection onSelectProject={setSelectedProject} />
        <TrajectorySection />
        <ContactSection />
      </main>

      <Footer />

      {/* Case Study Slide-Over Dossier + Fullscreen Lightbox */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Engineering Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={setSelectedProject}
      />
    </div>
  );
}
