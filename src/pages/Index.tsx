import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FounderSection } from "@/components/sections/FounderSection";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { ArchiveSection } from "@/components/sections/ArchiveSection";
import { RitualSection } from "@/components/sections/RitualSection";
import { BooksSection } from "@/components/sections/BooksSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { ContactSection } from "@/components/sections/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FounderSection />
        <ProgramsSection />
        <ArchiveSection />
        <RitualSection />
        <BooksSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
