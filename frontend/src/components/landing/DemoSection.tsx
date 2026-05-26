'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ContainerScroll } from '@/components/ui/ContainerScroll';
import { MagicText } from '@/components/ui/MagicText';
import { IconSparkles, IconTerminal2, IconCodeCircle2, IconFolderFilled, IconBrandPython } from '@tabler/icons-react';

export default function DemoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Internal timeline opacities mapped to scroll
  const step1Opacity = useTransform(scrollYProgress, [0.3, 0.45, 0.6], [1, 1, 0.3]);
  const step2Opacity = useTransform(scrollYProgress, [0.45, 0.6, 0.75], [0.3, 1, 0.3]);
  const step3Opacity = useTransform(scrollYProgress, [0.6, 0.75, 0.9], [0.3, 1, 1]);

  return (
    <section ref={containerRef} className="relative w-full max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col items-center pb-32">
      
      {/* Magic Text Intro */}
      <div className="w-full max-w-5xl py-32 flex flex-col items-center justify-center">
        <MagicText text="Stop reverse-engineering architecture in your head. Codelit parses ASTs, analyzes dependencies, and maps your entire monolithic or microservice architecture instantly." />
      </div>

      {/* 3D Container Scroll Tutorial */}
      <ContainerScroll
        titleComponent={
          <div className="mb-10 text-center">
            <h2 className="text-[36px] md:text-[56px] font-bold tracking-tight text-white mb-4">
              A staff engineer <br />
              <span className="text-[#8B8B9E]">in your browser.</span>
            </h2>
            <p className="text-[#8B8B9E] max-w-2xl mx-auto text-[18px]">Interact with your code at the architectural level.</p>
          </div>
        }
      >
        <div className="flex flex-col md:flex-row h-full w-full bg-[#0A0A0F] font-sans">
          
          {/* Timeline Steps Left Sidebar */}
          <div className="w-full md:w-[340px] border-r border-[#2A2A38] bg-[#111118] p-8 flex flex-col justify-center gap-10">
            
            <motion.div style={{ opacity: step1Opacity }} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-[10px] bg-[#7C6EF8]/20 flex items-center justify-center shrink-0 border border-[#7C6EF8]/50 shadow-[0_0_15px_rgba(124,110,248,0.2)]">
                <IconCodeCircle2 size={20} className="text-[#7C6EF8]" />
              </div>
              <div>
                <h4 className="text-[16px] text-white font-bold mb-2">1. Analyze AST & Imports</h4>
                <p className="text-[13px] text-[#8B8B9E] leading-relaxed">Codelit parses your source code into an Abstract Syntax Tree to build a deterministic dependency graph.</p>
              </div>
            </motion.div>

            <motion.div style={{ opacity: step2Opacity }} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-[10px] bg-[#4ade80]/10 flex items-center justify-center shrink-0 border border-[#4ade80]/30 shadow-[0_0_15px_rgba(74,222,128,0.1)]">
                <IconTerminal2 size={20} className="text-[#4ade80]" />
              </div>
              <div>
                <h4 className="text-[16px] text-white font-bold mb-2">2. LLM Code Explanation</h4>
                <p className="text-[13px] text-[#8B8B9E] leading-relaxed">Our pipeline processes complex files and injects semantic explanations directly into your file explorer.</p>
              </div>
            </motion.div>

            <motion.div style={{ opacity: step3Opacity }} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-[10px] bg-[#ffbd2e]/10 flex items-center justify-center shrink-0 border border-[#ffbd2e]/30 shadow-[0_0_15px_rgba(255,189,46,0.1)]">
                <IconSparkles size={20} className="text-[#ffbd2e]" />
              </div>
              <div>
                <h4 className="text-[16px] text-white font-bold mb-2">3. Context-Aware Chat</h4>
                <p className="text-[13px] text-[#8B8B9E] leading-relaxed">Ask architectural questions. The AI uses your specific codebase embeddings to generate precise answers.</p>
              </div>
            </motion.div>
          </div>

          {/* Highly Technical Mock IDE Interface */}
          <div className="flex-1 flex overflow-hidden bg-[#05050A]">
            
            {/* Mock File Tree */}
            <div className="w-[240px] border-r border-[#2A2A38] bg-[#0A0A0F] p-4 flex flex-col gap-1 overflow-y-auto font-mono text-[12px]">
              <div className="text-[10px] font-bold text-[#8B8B9E] uppercase tracking-wider mb-3">codelit-backend</div>
              
              <div className="flex items-center gap-2 text-[#FFFFFF] py-1 px-2">
                <IconFolderFilled size={14} className="text-[#8B8B9E]" /> app
              </div>
              <div className="flex items-center gap-2 text-[#FFFFFF] py-1 px-2 ml-4">
                <IconFolderFilled size={14} className="text-[#8B8B9E]" /> api
              </div>
              <div className="flex items-center gap-2 text-[#FFFFFF] py-1 px-2 ml-8">
                <IconFolderFilled size={14} className="text-[#8B8B9E]" /> v1
              </div>
              <motion.div 
                style={{ opacity: step2Opacity }}
                className="flex items-center gap-2 text-[#7C6EF8] bg-[#7C6EF8]/10 py-1 px-2 ml-12 rounded-[4px]"
              >
                <IconBrandPython size={14} className="text-[#7C6EF8]" /> ai.py
              </motion.div>
              <div className="flex items-center gap-2 text-[#8B8B9E] py-1 px-2 ml-12">
                <IconBrandPython size={14} className="text-[#8B8B9E]" /> repos.py
              </div>
              <div className="flex items-center gap-2 text-[#FFFFFF] py-1 px-2 ml-4 mt-2">
                <IconFolderFilled size={14} className="text-[#8B8B9E]" /> core
              </div>
              <div className="flex items-center gap-2 text-[#8B8B9E] py-1 px-2 ml-8">
                <IconBrandPython size={14} className="text-[#8B8B9E]" /> config.py
              </div>
              <div className="flex items-center gap-2 text-[#8B8B9E] py-1 px-2 ml-8">
                <IconBrandPython size={14} className="text-[#8B8B9E]" /> security.py
              </div>
            </div>

            {/* Mock Editor & AI Analysis Panel */}
            <div className="flex-1 flex flex-col relative">
              
              {/* Top Editor Tab */}
              <div className="h-[40px] border-b border-[#2A2A38] bg-[#0A0A0F] flex items-center px-4 gap-2">
                <IconBrandPython size={14} className="text-[#7C6EF8]" />
                <span className="text-[12px] font-mono text-[#FFFFFF]">ai.py</span>
                <span className="text-[10px] text-[#8B8B9E] ml-4 font-sans">FastAPI Router</span>
              </div>

              {/* Code View */}
              <div className="flex-1 p-6 overflow-y-auto font-mono text-[13px] leading-[1.7] text-[#8B8B9E] bg-[#05050A]">
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">1</span>
                  <span><span className="text-[#4ade80]">from</span> fastapi <span className="text-[#4ade80]">import</span> APIRouter, Depends</span>
                </div>
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">2</span>
                  <span><span className="text-[#4ade80]">from</span> app.services.ai <span className="text-[#4ade80]">import</span> GroqClient</span>
                </div>
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">3</span>
                  <br/>
                </div>
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">4</span>
                  <span>router = APIRouter()</span>
                </div>
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">5</span>
                  <br/>
                </div>
                <div className="flex relative">
                  <span className="text-[#2A2A38] w-8 select-none">6</span>
                  <span><span className="text-[#7C6EF8]">@router.post</span>(<span className="text-[#ffbd2e]">&quot;/&#123;repo_id&#125;/explain&quot;</span>)</span>
                  
                  {/* Step 1 Overlay - AST Analysis Highlights */}
                  <motion.div 
                    style={{ opacity: step1Opacity }}
                    className="absolute right-0 top-0 bg-[#111118] border border-[#2A2A38] px-3 py-1 rounded-full text-[10px] text-[#8B8B9E] flex items-center gap-2"
                  >
                    <IconCodeCircle2 size={12} className="text-[#7C6EF8]" />
                    AST Dependency detected: GroqClient
                  </motion.div>
                </div>
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">7</span>
                  <span><span className="text-[#4ade80]">async def</span> <span className="text-[#60a5fa]">explain_file</span>(repo_id: str, path: str):</span>
                </div>
                <div className="flex">
                  <span className="text-[#2A2A38] w-8 select-none">8</span>
                  <span>    client = GroqClient()</span>
                </div>
                <div className="flex relative">
                  <span className="text-[#2A2A38] w-8 select-none">9</span>
                  <span>    <span className="text-[#4ade80]">return await</span> client.explain(path)</span>
                  
                  {/* Step 2 Overlay - Semantic Explanation */}
                  <motion.div 
                    style={{ opacity: step2Opacity }}
                    className="absolute right-0 top-[-20px] bg-[#111118] border border-[#4ade80]/30 px-4 py-3 rounded-[8px] shadow-2xl max-w-[280px]"
                  >
                    <div className="text-[10px] font-bold text-[#4ade80] uppercase mb-1">AI Logic Summary</div>
                    <div className="font-sans text-[12px] text-white leading-relaxed">
                      This endpoint receives a repository ID and file path, instantiates the Groq async client, and streams an LLM explanation of the specified file back to the user.
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Step 3 Overlay - Chat Assistant sliding up from bottom */}
              <motion.div 
                style={{ opacity: step3Opacity, y: useTransform(step3Opacity, [0, 1], [50, 0]) }}
                className="absolute bottom-0 left-0 right-0 h-[180px] bg-[#111118] border-t border-[#2A2A38] shadow-[0_-20px_50px_rgba(0,0,0,0.5)] p-5 flex flex-col gap-4"
              >
                <div className="flex items-center gap-2 border-b border-[#2A2A38] pb-3">
                  <IconSparkles size={16} className="text-[#ffbd2e]" />
                  <span className="text-[13px] font-bold text-[#FFFFFF]">Codelit Context Chat</span>
                </div>
                
                <div className="flex-1 overflow-y-auto flex flex-col gap-3 pr-2">
                  <div className="self-end bg-[#1a1a24] border border-[#2A2A38] rounded-[8px] px-3 py-2 text-[13px] text-white font-sans max-w-[80%]">
                    Which LLM model is the GroqClient using internally for this endpoint?
                  </div>
                  <div className="self-start bg-transparent text-[13px] text-[#8B8B9E] leading-relaxed font-sans max-w-[90%]">
                    Based on <span className="font-mono text-white">app/services/ai.py</span>, the <span className="font-mono text-white">GroqClient</span> is initialized with the <span className="font-mono text-[#ffbd2e]">&quot;llama-3.3-70b-versatile&quot;</span> model for file explanations.
                  </div>
                </div>
                
                <div className="h-8 rounded-[6px] bg-[#0A0A0F] border border-[#2A2A38] w-full mt-2" />
              </motion.div>

            </div>
          </div>

        </div>
      </ContainerScroll>

    </section>
  );
}
