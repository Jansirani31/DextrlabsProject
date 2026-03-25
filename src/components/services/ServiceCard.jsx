"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import ServiceFeatures from "./ServiceFeatures";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const slideLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const slideRight = {
  hidden: { opacity: 0, x: 50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.7, ease: "easeOut" } },
};

const ServiceCard = ({ service, index, reverse }) => {
  const imageVariant = reverse ? slideRight : slideLeft;
  const contentVariant = reverse ? slideLeft : slideRight;

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      className={`flex flex-col items-center gap-8 lg:gap-16 ${
        reverse ? "lg:flex-row-reverse" : "lg:flex-row"
      }`}
    >
      {/* Image */}
      <motion.div
        variants={imageVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className={`w-full h-full flex-1 relative flex items-center ${
          reverse ? "lg:justify-end" : "lg:justify-start"
        }`}
      >
        <div className="relative h-80 w-full max-w-lg lg:h-[500px] bg-white/10 rounded-2xl overflow-hidden">
          <Image
            src={service.image}
            alt={service.title}
            fill
            sizes="(max-width: 768px) 100vw, 500px"
            className="w-full h-full object-cover"
            quality={75}
            loading="lazy"
          />
        </div>
      </motion.div>

      {/* Content */}
      <motion.div
        variants={contentVariant}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        className="w-full flex-1 gap-4 flex flex-col lg:text-left"
      >
        <h3 className="text-xl md:text-3xl text-white max-w-md">
          {service.title}
        </h3>
        <p className="text-[#9E9FA7] text-sm md:text-base leading-relaxed max-w-md">
          {service.description}
        </p>
        <ServiceFeatures features={service.features} />
      </motion.div>
    </motion.div>
  );
};

export default ServiceCard;
