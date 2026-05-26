import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/landing/HeroSection';
import DemoSection from '@/components/landing/DemoSection';
import PainCards from '@/components/landing/PainCards';
import FinalCTA from '@/components/landing/FinalCTA';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[#0A0A0F] font-sans selection:bg-[#7C6EF8]/30 selection:text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <DemoSection />
      <PainCards />
      <FinalCTA />
    </main>
  );
}
