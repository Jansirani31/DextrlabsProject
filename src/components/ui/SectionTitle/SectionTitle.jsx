"use client";
import React from "react";
import { motion } from "framer-motion";
import { animateFadeYVariants } from "@/utils/animate";

const SectionTitle = ({ text, colorText }) => {
  return (
    <motion.h2
      variants={animateFadeYVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="mb-6"
    >
      {text}
      <motion.span className="dt-secondary-text pl-1">{colorText}</motion.span>
    </motion.h2>
  );
};

export default SectionTitle;
