"use client";

import Image from "next/image";
import Button from "../core/Button/Button";
import { motion } from "framer-motion";
import { animateFadeYVariants } from "@/utils/animate";

const ReadyToBuild = () => {
  const txtVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, delay: 0.2, ease: "easeOut" },
    },
  };
  return (
    <section className="ready-to-build" id="contact-us">
      
      <div 
      style={{ boxShadow: "inset 0px 0px 16px 5px #0036B41F" }}
      className="container-box"
      >
        <div className="gradient-border" />

        <div className="card-container">
        <motion.div
            variants={animateFadeYVariants()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative z-20"
          >
            <Image
              src={"/images/dextr-icon.svg"}
              width={500}
              height={500}
              className="img"
              alt="logo"
              loading="lazy"
            />
        </motion.div>

        <div className="txt-container">
            <motion.h2
              variants={animateFadeYVariants()}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              Ready to Build{" "}
              <span className="dt-secondary-text">What&apos;s Next?</span>
            </motion.h2>
            <motion.p
              variants={animateFadeYVariants()}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="body-txt"
            >
              Whether you&apos;re launching a product, scaling a platform, modernizing your enterprise, or entering new digital territory — Dextr Labs delivers strategy, design, and engineering you can trust.
            </motion.p>
        </div>
        <motion.div
          variants={animateFadeYVariants({ delay: 0.3 })}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <Button
            label="Start your Project"
            href={process.env.NEXT_PUBLIC_START_YOUR_PROJECT}
          />
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ReadyToBuild;
