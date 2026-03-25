"use client";
import { motion } from "framer-motion";
import { Chip } from "../ui/Chip/Chip";
import SectionTitle from "../ui/SectionTitle/SectionTitle";

const SectionHeader = ({ chipText, titleText, titleColorText, subText }) => {
  return (
    <div className="text-center mb-8 md:mb-16">
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Chip text={chipText} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
      >
        <SectionTitle text={titleText} colorText={titleColorText} />
      </motion.div>

      {subText && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="text-[#A0A0B8] text-sm md:text-base leading-relaxed max-w-2xl mx-auto mt-4 px-4"
        >
          {subText}
        </motion.p>
      )}
    </div>
  );
};

export default SectionHeader;
