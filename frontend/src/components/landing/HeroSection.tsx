'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { IconBrandGithub, IconArrowRight, IconCodeCircle2 } from '@tabler/icons-react';

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMounted, setIsMounted] = useState(false);

  // Mouse position for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Spring physics for smooth parallax
  const springConfig = { damping: 50, stiffness: 400 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  // Background Parallax Transforms
  const bgX = useTransform(smoothX, [-0.5, 0.5], ['-5%', '5%']);
  const bgY = useTransform(smoothY, [-0.5, 0.5], ['-5%', '5%']);

  // Floating elements Parallax Transforms
  const floatX1 = useTransform(smoothX, [-0.5, 0.5], ['-15%', '15%']);
  const floatY1 = useTransform(smoothY, [-0.5, 0.5], ['-15%', '15%']);
  const floatX2 = useTransform(smoothX, [-0.5, 0.5], ['10%', '-10%']);
  const floatY2 = useTransform(smoothY, [-0.5, 0.5], ['10%', '-10%']);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = clientX / innerWidth - 0.5;
      const y = clientY / innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[100vh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#0A0A0F]"
    >
      {/* --- INTERACTIVE BACKGROUND --- */}
      
      {/* 1. Base Grid */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20"
        style={{
          backgroundImage: 'linear-gradient(to right, #2A2A38 1px, transparent 1px), linear-gradient(to bottom, #2A2A38 1px, transparent 1px)',
          backgroundSize: '40px 40px'
        }}
      />

      {/* 2. Parallax Glow Grid */}
      <motion.div 
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 z-0 opacity-40 pointer-events-none flex items-center justify-center"
      >
        <div className="w-[800px] h-[800px] bg-gradient-to-tr from-[#7C6EF8]/20 via-transparent to-[#4ade80]/10 rounded-full blur-[100px]" />
      </motion.div>

      {/* 3. Floating Code Nodes (Parallax Foreground) */}
      {isMounted && (
        <>
          <motion.div 
            style={{ x: floatX1, y: floatY1 }}
            className="absolute top-[20%] left-[10%] z-0 hidden lg:flex items-center gap-2 px-4 py-2 bg-[#111118]/80 backdrop-blur-md border border-[#2A2A38] rounded-xl shadow-[0_0_30px_rgba(124,110,248,0.15)]"
          >
            <IconCodeCircle2 size={16} className="text-[#7C6EF8]" />
            <span className="text-[13px] font-mono text-[#8B8B9E]">api/auth/oauth.ts</span>
          </motion.div>

          <motion.div 
            style={{ x: floatX2, y: floatY2 }}
            className="absolute bottom-[25%] right-[12%] z-0 hidden lg:flex items-center gap-2 px-4 py-2 bg-[#111118]/80 backdrop-blur-md border border-[#2A2A38] rounded-xl shadow-[0_0_30px_rgba(74,222,128,0.1)]"
          >
            <span className="text-[13px] font-mono text-[#8B8B9E]"><span className="text-[#4ade80]">import</span> &#123; supabase &#125;</span>
          </motion.div>
        </>
      )}

      {/* --- FOREGROUND CONTENT --- */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mt-[-5vh]">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-2 border border-[#2A2A38] bg-[#111118]/50 backdrop-blur-xl text-[#8B8B9E] text-[13px] px-[16px] py-[8px] rounded-full mb-8 shadow-2xl hover:border-[#7C6EF8]/50 transition-colors cursor-pointer"
        >
          <span className="w-2 h-2 rounded-full bg-[#7C6EF8] shadow-[0_0_10px_#7C6EF8] animate-pulse" />
          <span>Codelit Context Engine 2.0 is live</span>
          <IconArrowRight size={14} className="ml-1" />
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="text-[clamp(48px,7vw,96px)] font-bold tracking-tight leading-[1.05] text-[#FFFFFF] mb-8"
        >
          See your entire <br />
          <span className="relative inline-block">
            <span className="absolute inset-0 bg-gradient-to-r from-[#7C6EF8] via-[#a89eff] to-[#7C6EF8] opacity-30 blur-[20px]" />
            <span className="relative bg-clip-text text-transparent bg-gradient-to-r from-[#FFFFFF] via-[#EAEAEA] to-[#8B8B9E]">
              codebase at once.
            </span>
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-[18px] md:text-[22px] text-[#8B8B9E] max-w-3xl leading-[1.6] mb-12"
        >
          Transform flat files into an interactive, AI-powered system map. Instantly trace dependencies, understand complex logic, and chat with your architecture.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          <button className="group relative w-full sm:w-auto bg-[#FFFFFF] text-[#0A0A0F] px-8 py-4 rounded-[12px] text-[16px] font-bold flex items-center justify-center gap-3 overflow-hidden shadow-[0_0_40px_rgba(255,255,255,0.15)] transition-transform hover:scale-[1.02] active:scale-[0.98]">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#0A0A0F]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
            <IconBrandGithub size={22} />
            <span className="relative z-10">Map a Repository</span>
          </button>
          
          <button className="w-full sm:w-auto bg-transparent border border-[#2A2A38] text-[#FFFFFF] px-8 py-4 rounded-[12px] text-[16px] font-semibold transition-colors hover:bg-[#111118] hover:border-[#8B8B9E]/50">
            Explore Demo Graph
          </button>
        </motion.div>

      </div>
      
      {/* Fade out bottom to blend with next section */}
      <div className="absolute bottom-0 left-0 right-0 h-[20vh] bg-gradient-to-t from-[#0A0A0F] to-transparent pointer-events-none" />
    </section>
  );
}
