import Navbar from "@/components/navbar/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import ServicesSection from "@/components/services/ServicesSection";
import PopularThemesSection from "@/components/themes/PopularThemesSection";
import HowItWorksSection from "@/components/howitworks/HowItWorksSection";
import BeforeAfterSection from "@/components/gallery/BeforeAfterSection";
import BuildYourDecorSection from "@/components/buildyourdecor/BuildYourDecorSection";
import TestimonialsSection from "@/components/testimonials/TestimonialsSection";
import CTASection from "@/components/cta/CTASection";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <PopularThemesSection />
      <HowItWorksSection />
      <BeforeAfterSection />
      <BuildYourDecorSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
