'use client';

import { IconDeviceDesktopAnalytics, IconGitMerge, IconDatabaseSearch } from '@tabler/icons-react';

export default function PainCards() {
  return (
    <section className="relative w-full max-w-[1200px] mx-auto px-6 md:px-12 py-32 z-10 bg-[#0A0A0F]">
      
      <div className="flex flex-col items-center text-center mb-20">
        <h2 className="text-[36px] md:text-[56px] font-bold tracking-tight text-white mb-6">
          Engineered for <span className="text-[#8B8B9E]">complex systems.</span>
        </h2>
        <p className="text-[18px] text-[#8B8B9E] max-w-2xl leading-[1.6]">
          Stop grepping through thousands of files. Codelit understands dependencies, execution flows, and architectural patterns out of the box.
        </p>
      </div>
      
      {/* Bento Box Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[280px]">
        
        {/* Main Bento (Spans 2 cols, 2 rows) */}
        <div className="md:col-span-2 md:row-span-2 bg-[#111118] border border-[#2A2A38] rounded-[32px] p-10 flex flex-col relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#7C6EF8]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10">
            <div className="w-12 h-12 rounded-[12px] bg-[#1a1a24] border border-[#2A2A38] flex items-center justify-center mb-6 shadow-xl">
              <IconGitMerge size={24} className="text-[#7C6EF8]" />
            </div>
            <h3 className="text-[28px] font-bold text-white mb-4">Trace execution flows instantly.</h3>
            <p className="text-[16px] text-[#8B8B9E] leading-[1.6] max-w-sm">
              Don&apos;t manually trace function calls across 15 files. Our context engine maps the entire call stack from API route down to the database query.
            </p>
          </div>

          {/* Animated Call Stack Mock UI */}
          <div className="absolute bottom-0 right-[-5%] w-[90%] bg-[#0A0A0F] border border-[#2A2A38] rounded-t-[16px] shadow-2xl p-5 transform transition-transform duration-700 group-hover:-translate-y-4 group-hover:-translate-x-4">
            <div className="flex flex-col gap-3 font-mono text-[12px]">
              <div className="flex items-center gap-3 text-white bg-[#1a1a24] px-3 py-2 rounded-md border border-[#7C6EF8]/30">
                <span className="text-[#7C6EF8]">POST</span> /api/v1/checkout
              </div>
              <div className="flex flex-col border-l border-[#2A2A38] ml-4 pl-4 gap-3">
                <div className="text-[#8B8B9E]">↳ <span className="text-[#4ade80]">middleware.ts</span> verifySession()</div>
                <div className="text-[#8B8B9E]">↳ <span className="text-[#4ade80]">services/stripe.ts</span> createPaymentIntent()</div>
                <div className="text-[#8B8B9E]">↳ <span className="text-[#4ade80]">db/repositories.ts</span> updateOrderStatus()</div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Bento (Spans 2 cols, 1 row) */}
        <div className="md:col-span-2 md:row-span-1 bg-[#111118] border border-[#2A2A38] rounded-[32px] p-8 flex flex-col justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-[#ffbd2e]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10 flex items-start justify-between">
            <div className="max-w-[70%]">
              <div className="w-10 h-10 rounded-[10px] bg-[#1a1a24] border border-[#2A2A38] flex items-center justify-center mb-4">
                <IconDatabaseSearch size={20} className="text-[#ffbd2e]" />
              </div>
              <h3 className="text-[20px] font-bold text-white mb-2">Understand legacy code.</h3>
              <p className="text-[14px] text-[#8B8B9E] leading-[1.5]">
                Drop in a 10-year-old undocumented monolith and get plain-English explanations of critical business logic.
              </p>
            </div>
          </div>
        </div>

        {/* Third Bento (Spans 2 cols, 1 row) */}
        <div className="md:col-span-2 md:row-span-1 bg-[#111118] border border-[#2A2A38] rounded-[32px] p-8 flex flex-col justify-center relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-bl from-[#4ade80]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10 flex items-start justify-between">
            <div className="max-w-[70%]">
              <div className="w-10 h-10 rounded-[10px] bg-[#1a1a24] border border-[#2A2A38] flex items-center justify-center mb-4">
                <IconDeviceDesktopAnalytics size={20} className="text-[#4ade80]" />
              </div>
              <h3 className="text-[20px] font-bold text-white mb-2">Semantic code search.</h3>
              <p className="text-[14px] text-[#8B8B9E] leading-[1.5]">
                Search your codebase by concepts, not exact regex matches. &quot;Where do we handle rate limiting?&quot;
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
