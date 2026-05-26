'use client';

import { api } from '@/lib/api';
import { motion } from 'framer-motion';
import { IconBrandGithub } from '@tabler/icons-react';

export default function FinalCTA() {
  return (
    <section className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 py-32 mt-12 mb-24 z-10">
      
      <div className="relative rounded-[32px] bg-gradient-to-b from-[#111118] to-[#0A0A0F] border border-[#2A2A38] py-24 px-8 text-center flex flex-col items-center overflow-hidden">
        
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[200px] bg-[#7C6EF8] opacity-10 blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-[#4ade80] opacity-10 blur-[80px] pointer-events-none" />

        <h2 className="text-[48px] md:text-[64px] font-bold tracking-tight text-white mb-6">
          Ready to map your <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#7C6EF8] to-[#a89eff]">codebase?</span>
        </h2>
        
        <p className="text-[#8B8B9E] text-[18px] md:text-[22px] max-w-2xl leading-relaxed mb-12">
          Import your first repository in seconds. No complex setup, no configuration files. Just instant codebase understanding.
        </p>
        
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.location.href = api.auth.loginUrl()}
          className="group relative bg-[#FFFFFF] text-[#0A0A0F] px-[40px] py-[20px] rounded-[16px] text-[18px] font-bold transition-all shadow-[0_0_40px_rgba(255,255,255,0.15)] hover:shadow-[0_0_80px_rgba(255,255,255,0.25)] flex items-center gap-3 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
          <IconBrandGithub size={24} />
          <span className="relative z-10">Get Started for Free</span>
        </motion.button>
        
        <p className="text-[14px] text-[#8B8B9E] mt-8 font-mono">
          No credit card required. Private repositories fully supported.
        </p>
      </div>
    </section>
  );
}
