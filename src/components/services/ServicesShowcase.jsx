"use client";
import { motion } from "framer-motion";
import ServiceCard from "@/components/services/ServiceCard";
import SectionHeader from "@/components/services/ServicesHeader";

const ServicesShowcase = () => {
  const services = [
    {
      title: "Web & Mobile Products",
      description:
        "We design and build high-performance websites, web apps, and mobile platforms from the ground up. Fast, scalable, and built around real user behavior.",
      features: ["UI/UX Design", "Web Applications", "Mobile Apps", "Responsive & PWA"],
      image: "/images/web-mobile-development.png",
    },
    {
      title: "Enterprise Software & SaaS",
      description:
        "Custom SaaS platforms, internal tools, CRMs, admin systems, and enterprise dashboards — built for operational complexity and designed to scale with your business.",
      features: ["SaaS Platforms", "Internal Tools", "API Integrations", "Cloud Infrastructure"],
      image: "/images/smart-contracts.png",
    },
    {
      title: "AI & Business Automation",
      description:
        "We integrate AI into your products and operations — automating workflows, building LLM-powered features, and turning your data into real business intelligence.",
      features: ["AI Product Features", "Workflow Automation", "Data Pipelines", "LLM Integration"],
      image: "/images/web-mobile-development.png",
    },
    {
      title: "Digital Consultancy & Strategy",
      description:
        "Before we build, we think. Structured engagements covering product strategy, technology architecture, go-to-market planning, and digital transformation roadmaps.",
      features: ["Product Strategy", "Tech Architecture", "GTM Planning", "Digital Transformation"],
      image: "/images/web-mobile-development.png",
    },
    {
      title: "Loyalty & Engagement Platforms",
      description:
        "We build loyalty systems that deepen customer relationships — from points and rewards programs to tokenized engagement and gamified brand experiences.",
      features: ["Rewards Programs", "Tokenized Engagement", "Gamified Experiences", "Brand Loyalty"],
      image: "/images/loyalty-programs.png",
    },
    {
      title: "Blockchain & Web3 Solutions",
      description:
        "Smart contracts, DeFi mechanisms, NFT platforms, DAO governance, and metaverse experiences — for businesses that need the power of decentralized infrastructure.",
      features: ["Smart Contracts", "NFT & Token Standards", "DeFi & Staking", "Metaverse & AR/VR"],
      image: "/images/ar-vr.png",
    },
  ];

  return (
    <motion.section
      id="services"
      className="min-h-screen relative screen-width"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.6 }}
    >
      <div className="relative z-[2] w-full mx-auto pt-10 md:py-20 bg-[#01010F] border border-[#1E1E1F] rounded-xl">
        <SectionHeader
          chipText={"Our Services"}
          titleText={"What We "}
          titleColorText={"Build & Deliver"}
          subText={"Products, platforms, and solutions across every domain of digital business."}
        />
        <div className="space-y-20 px-6 md:px-20 pb-6 overflow-hidden">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              index={index}
              reverse={!(index % 2 === 0)}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default ServicesShowcase;
