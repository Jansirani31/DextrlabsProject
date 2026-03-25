import ServicesShowcase from "@/components/services/ServicesShowcase";
import WhyUsSection from "@/components/whyus/WhyUsSection";
import Features from "@/components/Features/Features";
import Investors from "@/components/Investors/Investors";
import ReadyToBuild from "@/components/readytobuild/ReadyToBuild";
import Hero from "@/components/Hero/Hero";
import Footer from "@/components/Footer/Footer";
import DxFooterImg from "@/components/Footer/DxFooterImg";
import Header from "@/components/header/Header";
import HowWeEngage from "@/components/howweengage/HowWeEngage";

// Page-level metadata overrides layout defaults for the homepage
export const metadata = {
  title: "Dextrlabs — Custom Software, Web3 & AI Development Company",
  description:
    "Dextrlabs partners with startups, enterprises & institutions to design, build and scale web products, mobile apps, SaaS, AI solutions, blockchain systems and enterprise software. One partner. Every layer of digital.",
  alternates: {
    canonical: "https://dextrlabs.com",
  },
};

export default function Home() {
  return (
    <main className="text-white">
      {/* Skip-to-content link for screen readers / accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-white focus:text-black focus:px-4 focus:py-2 focus:rounded"
      >
        Skip to main content
      </a>
      <Header />
      <div id="main-content">
        <Hero />
        <WhyUsSection />
        <ServicesShowcase />
        <HowWeEngage />
        <Features />
        <Investors />
        <ReadyToBuild />
      </div>
      <Footer />
      <DxFooterImg />
    </main>
  );
}
