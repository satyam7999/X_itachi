"use client";

import { useState } from "react";
import Preloader from "@/components/preloader/Preloader";
import CustomCursor from "@/components/cursor/CustomCursor";
import FilmGrain from "@/components/effects/FilmGrain";
import EmberParticles from "@/components/effects/EmberParticles";
import RedAtmosphere from "@/components/effects/RedAtmosphere";
import Navbar from "@/components/navigation/Navbar";
import SectionProgress from "@/components/navigation/SectionProgress";

import ItachiHero from "@/components/hero/ItachiHero";
import ItachiStory from "@/components/sections/ItachiStory";
import SharinganZoom from "@/components/sections/SharinganZoom";
import MangekyoSplit from "@/components/sections/MangekyoSplit";
import AmaterasuFlame from "@/components/sections/AmaterasuFlame";
import AkatsukiGallery from "@/components/sections/AkatsukiGallery";
import SusanooEscalation from "@/components/sections/SusanooEscalation";
import FinalItachi from "@/components/sections/FinalItachi";

export default function Home() {
  const [preloaderDone, setPreloaderDone] = useState(false);

  return (
    <div className="relative bg-[#030303] text-[#E8E5E1] min-h-screen overflow-x-hidden">
      {/* Film opening Preloader */}
      {!preloaderDone && (
        <Preloader onComplete={() => setPreloaderDone(true)} />
      )}

      {/* Global Visual Overlays & Controls */}
      <CustomCursor />
      <FilmGrain />
      <EmberParticles />
      <RedAtmosphere />

      {/* Navigation & Progress */}
      <Navbar />
      <SectionProgress />

      {/* Main Orchestration */}
      <main id="main-content">
        {/* 01 — Hero */}
        <ItachiHero />

        {/* 02 — Story of Itachi */}
        <ItachiStory />

        {/* 03 — Sharingan Pupil Zoom */}
        <SharinganZoom />

        {/* 04 — Mangekyo Split Collision */}
        <MangekyoSplit />

        {/* 05 — Amaterasu Black Flame */}
        <AmaterasuFlame />

        {/* 06 — Akatsuki Pinned Horizontal Gallery */}
        <AkatsukiGallery />

        {/* 07 — Susanoo Giant Form Escalation */}
        <SusanooEscalation />

        {/* 08 — Final Itachi Quote & Archive Entrance */}
        <FinalItachi />
      </main>
    </div>
  );
}
