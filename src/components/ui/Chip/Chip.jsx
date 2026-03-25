"use client";
import React from "react";
import { motion } from "framer-motion";
import { animateFadeYVariants } from "@/utils/animate";

const Chip = ({ text, icon }) => {
  return (
    <motion.div
      variants={animateFadeYVariants()}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
      className="ds-chip"
    >
      {icon ? (
        <span className="chip-icon" aria-hidden>
          {icon}
        </span>
      ) : null}
      <span className="chip-text">{text}</span>
    </motion.div>
  );
};

export { Chip };
