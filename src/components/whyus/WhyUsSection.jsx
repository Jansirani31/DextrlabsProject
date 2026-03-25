"use client";
import { motion } from "framer-motion";
import SectionHeader from "../services/ServicesHeader";
import { FeaturesGrid } from "./FeaturesGrid";
import AnimatedBackground from "../ui/AnimatedBackground";

const WhyUsSection = () => {
  return (
    <motion.section
      id="about-us"
      className="md:py-12 screen-width py-4 flex justify-center items-center relative overflow-hidden"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6 }}
    >
      <AnimatedBackground />
      <div className="relative z-10 w-full mx-auto py-4 md:py-20">
        <SectionHeader
          chipText={"Why Dextr Labs?"}
          titleText={"One Partner for Every "}
          titleColorText={"Digital Challenge"}
          subText={"We don't specialize in one layer of technology. We build across all of them — with strategy, design, and engineering that actually delivers."}
        />
        <FeaturesGrid />
      </div>
    </motion.section>
  );
};

export default WhyUsSection;
