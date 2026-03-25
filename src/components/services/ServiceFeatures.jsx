"use client";

import { CheckIcon } from "@/utils/icon";
import { motion } from "framer-motion";

const ServiceFeatures = ({ features }) => {
  return (
    <div className="space-y-3">
      {features.map((feature, i) => (
        <motion.div
          key={i}
          className="flex items-center text-xs md:text-sm lg:justify-start gap-3"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.7 + i * 0.1, duration: 0.4 }}
          viewport={{once: true}}
        >
          <motion.div className="size-8 flex justify-center items-center bg-[#1E1E1F] rounded">
            <CheckIcon className="w-4 text-white" />
          </motion.div>
          <span className="text-[#D9DADE]">{feature}</span>
        </motion.div>
      ))}
    </div>
  );
};

export default ServiceFeatures;
