import { useEffect } from "react";
import HeroSection from "@/components/hero-section";
import TeamSection from "@/components/team-section";
import AboutSection from "@/components/about-section";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import WhatsAppFloat from "@/components/whatsapp-float";

export default function Home() {
  useEffect(() => {
    // Remove parallax effect - just normal scrolling
  }, []);

  return (
    <div className="bg-black text-white font-sans relative overflow-hidden">
      {/* Animated golden gradient background orb */}
      <div className="golden-orb"></div>
      
      <HeroSection />
      <TeamSection />
      <AboutSection />
      <ContactSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
