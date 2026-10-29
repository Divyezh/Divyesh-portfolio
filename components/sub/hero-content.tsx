'use client';

import React from 'react';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, ArrowRight, Send, ShieldCheck, Radio } from 'lucide-react';
import { Android } from '@/components/ui/android';

export default function HeroContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative w-full flex flex-col justify-center items-center px-2 sm:px-4 md:px-6 pt-16 sm:pt-20 pb-4 sm:pb-6 overflow-hidden">
      
      {/* ══════════════════════════════════════════════════════════════════════
          EXACTLY THREE OVERSIZED VISUAL SCREENS (FAN / OVERLAPPING ARRANGEMENT)
          Consistent 3-screen layout across all devices: Mobile, Tablet, Desktop!
      ══════════════════════════════════════════════════════════════════════ */}
      <div className="relative w-full max-w-[1050px] mx-auto flex flex-row items-center justify-center mt-2 sm:mt-4 select-none">

        {/* ──────────────────────────────────────────────────────────────────
            1. LEFT SCREEN — OJAS HOSPITAL (Magic UI Android, Tilted outward -6°)
        ────────────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -30, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="w-[105px] xs:w-[130px] sm:w-[175px] md:w-[245px] lg:w-[285px] xl:w-[305px] shrink-0 -mr-4 xs:-mr-7 sm:-mr-9 md:-mr-12 lg:-mr-14 z-10 group"
        >
          {/* Rotated Wrapper */}
          <div
            className={`relative transition-all duration-500 ease-out origin-bottom-right ${
              !shouldReduceMotion
                ? 'rotate-[-6deg] md:group-hover:rotate-0 md:group-hover:scale-105 md:group-hover:z-30'
                : ''
            }`}
          >
            {/* Metadata Label Tag */}
            <div className="flex items-center justify-between mb-1.5 sm:mb-2.5 px-1 sm:px-2">
              <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[8px] xs:text-[9px] sm:text-[11px] font-mono font-semibold tracking-wider uppercase text-indigo-300 bg-[#0e0c1f]/90 border border-indigo-400/30 backdrop-blur-md shadow-md whitespace-nowrap">
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                01 / CLIENT
              </span>
              <span className="text-[9px] sm:text-[11px] font-mono text-emerald-400 hidden sm:inline-flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                Live Build
              </span>
            </div>

            {/* Clickable Android Device Shell */}
            <a
              href="https://www.ojashospitalmultispecility.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="block relative rounded-[18px] xs:rounded-[22px] sm:rounded-[28px] md:rounded-[34px] p-1 sm:p-1.5 md:p-2 bg-[#0c0a1a]/95 border border-white/20 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.9),0_0_25px_rgba(99,102,241,0.2)] md:group-hover:border-indigo-400/60 md:group-hover:shadow-[0_30px_80px_rgba(99,102,241,0.35)] transition-all duration-500 backdrop-blur-xl cursor-pointer"
              aria-label="View Ojas Hospital Multispeciality Live Website"
            >
              {/* Magic UI Android Mockup */}
              <div className="w-full h-auto aspect-[382/832] relative overflow-hidden rounded-[14px] xs:rounded-[18px] sm:rounded-[22px] md:rounded-[26px]">
                <Android
                  src="/assets/mobile-ojas.jpeg"
                  className="w-full h-full drop-shadow-2xl"
                />

                {/* Ambient Screen Glare */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20 md:group-hover:opacity-10 transition-opacity"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.02) 40%, transparent 65%)',
                  }}
                />

                {/* Hover Badge (desktop only) */}
                <div className="hidden md:flex absolute inset-0 bg-indigo-950/25 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-white/30 text-white text-xs font-semibold shadow-xl backdrop-blur-md">
                    <span>Visit Live Site</span>
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
                  </span>
                </div>
              </div>
            </a>

            {/* Project Caption */}
            <div className="flex items-center justify-between mt-1.5 sm:mt-2.5 px-1 sm:px-2">
              <span className="text-[9px] xs:text-[10px] sm:text-xs md:text-[13px] font-bold text-white font-sans truncate">
                Ojas Hospital
              </span>
              <a
                href="https://www.ojashospitalmultispecility.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[9px] sm:text-xs font-medium text-indigo-400 hover:text-indigo-300 transition-colors hidden xs:inline-flex items-center gap-0.5 sm:gap-1 shrink-0"
              >
                <span>Live</span>
                <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </a>
            </div>
          </div>
        </motion.div>


        {/* ──────────────────────────────────────────────────────────────────
            2. CENTER SCREEN — CHARACTER PORTRAIT (Upright, Tallest, In Front)
        ────────────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 25, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="w-[124px] xs:w-[152px] sm:w-[195px] md:w-[275px] lg:w-[315px] xl:w-[335px] shrink-0 z-20 group"
        >
          {/* Portrait Wrapper */}
          <div className="relative transition-transform duration-500 ease-out md:group-hover:scale-[1.02]">
            
            {/* Restrained Violet-Blue Studio Glow behind center frame */}
            <div
              className="absolute -inset-3 sm:-inset-6 rounded-[24px] sm:rounded-[36px] pointer-events-none -z-10 blur-[40px] sm:blur-[60px] opacity-80 md:group-hover:opacity-100 transition-opacity"
              style={{
                background:
                  'radial-gradient(circle at 50% 40%, rgba(99,102,241,0.5) 0%, rgba(139,92,246,0.25) 40%, transparent 75%)',
              }}
            />

            {/* Slim Vertical Portrait-Style Frame (Tallest in composition) */}
            <div className="rounded-[20px] xs:rounded-[24px] sm:rounded-[30px] md:rounded-[38px] bg-gradient-to-b from-white/20 via-[#100d24]/95 to-[#06050b] p-1 sm:p-1.5 md:p-2.5 border border-white/25 shadow-[0_25px_70px_rgba(0,0,0,0.95),0_0_35px_rgba(99,102,241,0.35)]">
              
              {/* Inner Portrait Canvas */}
              <div className="relative w-full h-[255px] xs:h-[290px] sm:h-[370px] md:h-[490px] lg:h-[570px] xl:h-[600px] rounded-[16px] xs:rounded-[20px] sm:rounded-[26px] md:rounded-[30px] overflow-hidden bg-gradient-to-b from-[#181330] via-[#0e0a1f] to-[#050508] flex items-center justify-center border border-white/10">
                
                {/* Radial Lighting framing the head and shoulders */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 35%, rgba(129,140,248,0.35) 0%, rgba(99,102,241,0.15) 45%, transparent 70%)',
                  }}
                />

                {/* Character Image (Holding smartphone, transparent background) */}
                <Image
                  src="/assets/Divyesh.webp"
                  alt="Divyesh Soni - Creative Developer & AI Engineer"
                  fill
                  priority
                  fetchPriority="high"
                  unoptimized
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 280px, 340px"
                  className="object-contain object-bottom drop-shadow-[0_15px_35px_rgba(0,0,0,0.95)]"
                />

                {/* Subtle Bottom Vignette */}
                <div
                  className="absolute inset-x-0 bottom-0 h-10 sm:h-16 pointer-events-none"
                  style={{
                    background: 'linear-gradient(to top, rgba(5,5,8,0.85) 0%, transparent 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </motion.div>


        {/* ──────────────────────────────────────────────────────────────────
            3. RIGHT SCREEN — VIVA MEETING (Magic UI Android, Tilted outward +6°)
        ────────────────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 30, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="w-[105px] xs:w-[130px] sm:w-[175px] md:w-[245px] lg:w-[285px] xl:w-[305px] shrink-0 -ml-4 xs:-ml-7 sm:-ml-9 md:-ml-12 lg:-ml-14 z-10 group"
        >
          {/* Rotated Wrapper */}
          <div
            className={`relative transition-all duration-500 ease-out origin-bottom-left ${
              !shouldReduceMotion
                ? 'rotate-[6deg] md:group-hover:rotate-0 md:group-hover:scale-105 md:group-hover:z-30'
                : ''
            }`}
          >
            {/* Metadata Label Tag */}
            <div className="flex items-center justify-between mb-1.5 sm:mb-2.5 px-1 sm:px-2">
              <span className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-[8px] xs:text-[9px] sm:text-[11px] font-mono font-semibold tracking-wider uppercase text-sky-300 bg-[#0c1322]/90 border border-sky-400/30 backdrop-blur-md shadow-md whitespace-nowrap">
                <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-sky-400 animate-pulse" />
                02 / APP
              </span>
              <span className="text-[9px] sm:text-[11px] font-mono text-sky-400 hidden sm:inline-flex items-center gap-1">
                <Radio className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                WebRTC
              </span>
            </div>

            {/* Clickable Android Device Shell */}
            <a
              href="https://viva-meeting-app.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="block relative rounded-[18px] xs:rounded-[22px] sm:rounded-[28px] md:rounded-[34px] p-1 sm:p-1.5 md:p-2 bg-[#0c0a1a]/95 border border-white/20 shadow-[0_15px_40px_-10px_rgba(0,0,0,0.9),0_0_25px_rgba(56,189,248,0.2)] md:group-hover:border-sky-400/60 md:group-hover:shadow-[0_30px_80px_rgba(56,189,248,0.35)] transition-all duration-500 backdrop-blur-xl cursor-pointer"
              aria-label="Launch Viva Meeting Web Application"
            >
              {/* Magic UI Android Mockup */}
              <div className="w-full h-auto aspect-[382/832] relative overflow-hidden rounded-[14px] xs:rounded-[18px] sm:rounded-[22px] md:rounded-[26px]">
                <Android
                  src="/assets/mobile-viva.jpeg"
                  className="w-full h-full drop-shadow-2xl"
                />

                {/* Ambient Screen Glare */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-20 md:group-hover:opacity-10 transition-opacity"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.02) 40%, transparent 65%)',
                  }}
                />

                {/* Hover Badge (desktop only) */}
                <div className="hidden md:flex absolute inset-0 bg-sky-950/25 opacity-0 group-hover:opacity-100 transition-opacity items-center justify-center pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/85 border border-white/30 text-white text-xs font-semibold shadow-xl backdrop-blur-md">
                    <span>Launch Web App</span>
                    <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
                  </span>
                </div>
              </div>
            </a>

            {/* Project Caption */}
            <div className="flex items-center justify-between mt-1.5 sm:mt-2.5 px-1 sm:px-2">
              <span className="text-[9px] xs:text-[10px] sm:text-xs md:text-[13px] font-bold text-white font-sans truncate">
                Viva Meeting
              </span>
              <a
                href="https://viva-meeting-app.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[9px] sm:text-xs font-medium text-sky-400 hover:text-sky-300 transition-colors hidden xs:inline-flex items-center gap-0.5 sm:gap-1 shrink-0"
              >
                <span>Live</span>
                <ExternalLink className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
              </a>
            </div>
          </div>
        </motion.div>

      </div>


      {/* ══════════════════════════════════════════════════════════════════════
          TYPOGRAPHIC COMPOSITION BENEATH THE THREE SCREENS
      ══════════════════════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-center text-center mt-6 sm:mt-8 md:mt-10 max-w-[620px] mx-auto px-4 z-20"
      >
        {/* Name: DIVYESH SONI (Single line, bold modern font) */}
        <h1 className="text-2xl xs:text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight font-sans whitespace-nowrap">
          DIVYESH SONI
        </h1>

        {/* Role Beneath Name */}
        <p className="text-[11px] xs:text-xs sm:text-sm md:text-base font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-200 via-indigo-300 to-violet-300 tracking-normal mt-1 sm:mt-1.5 font-sans">
          Frontend Developer · Full-Stack Developer · AI Enthusiast
        </p>

        {/* Short Concise Description */}
        <p className="text-[11px] xs:text-xs sm:text-sm text-slate-300 max-w-[500px] leading-relaxed mt-1.5 sm:mt-2 text-center font-normal px-2">
          I build modern web experiences, interactive interfaces, and AI-powered products that turn ideas into real-world solutions.
        </p>

        {/* Two Clear Buttons */}
        <div className="flex items-center justify-center gap-2.5 sm:gap-4 mt-4 sm:mt-6 w-full max-w-[380px]">
          {/* Button 1: Explore My Work */}
          <a
            href="#projects"
            className="group relative inline-flex items-center justify-center gap-2 px-4 xs:px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-bold text-black bg-white hover:bg-slate-100 border border-white/80 shadow-[0_4px_20px_rgba(255,255,255,0.25)] hover:shadow-[0_6px_28px_rgba(255,255,255,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span>Explore My Work</span>
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-black/10 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
              <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-black" />
            </span>
          </a>

          {/* Button 2: Get in Touch */}
          <a
            href="#contact"
            className="group relative inline-flex items-center justify-center gap-2 px-4 xs:px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#0e0c1f]/90 hover:bg-white/10 border border-white/20 hover:border-white/40 shadow-[0_4px_20px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.15)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
          >
            <span>Get in Touch</span>
            <span className="w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-white/10 flex items-center justify-center group-hover:rotate-12 transition-transform">
              <Send className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-indigo-300" />
            </span>
          </a>
        </div>
      </motion.div>

    </div>
  );
}
