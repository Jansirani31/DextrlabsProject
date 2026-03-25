"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Chip } from "../ui/Chip/Chip";
import Image from "next/image";
import Button from "../core/Button/Button";
import {
  GlobalIcon,
  RightArrowIcon,
  SecureIcon,
  ThunderIcon,
  WalletIcon,
} from "@/utils/icon";
import Spline from "@splinetool/react-spline";
import Animator from "../Animator";
import { AnimatePresence, motion } from "framer-motion";
import { animateFadeYVariants } from "@/utils/animate";

const cyclingWords = [
  "Digital Products",
  "Business Solutions",
  "Enterprise Platforms",
  "What You Need",
];

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "50+", label: "Global Clients" },
  { value: "8+", label: "Years of Experience" },
];

export default function Hero() {
  const [showLoader, setShowLoader] = useState(true);
  const [wordIndex, setWordIndex] = useState(0);
  const [displayWord, setDisplayWord] = useState(cyclingWords[0]);
  const [isGlitching, setIsGlitching] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsGlitching(true);
      setTimeout(() => {
        setWordIndex((prev) => {
          const next = (prev + 1) % cyclingWords.length;
          setDisplayWord(cyclingWords[next]);
          return next;
        });
        setIsGlitching(false);
      }, 400);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="dx-hero">
      <div className="container">

        {/* 1. Badge */}
        <motion.div
          variants={animateFadeYVariants()}
          initial="hidden"
          animate={showLoader ? "hidden" : "visible"}
          viewport={{ once: true }}
          className="badge"
        >
        
          <Chip
            text="Digital Products. Business Solutions. Built Right."
            icon={
              <div className="icon">
                <GlobalIcon className="h-6 w-6" />
              </div>
            }
          />
        </motion.div>

        {/* 2. Heading */}
        <motion.div
          variants={animateFadeYVariants({ delay: 0.25 })}
          initial="hidden"
          animate={showLoader ? "hidden" : "visible"}
          className="title-wrapper"
        >
          <h1 className="title">
            <span className="title-static">Building&nbsp;</span>
            <span
              className={`title-cycling transition-all duration-300 ${
                isGlitching
                  ? "opacity-0 translate-y-2 blur-sm"
                  : "opacity-100 translate-y-0 blur-0"
              }`}
              style={{ transitionTimingFunction: "ease-out" }}
            >
              {displayWord}
            </span>
          </h1>
        </motion.div>

        {/* 3. Subtitle */}
        <motion.p
          className="subtitle"
          variants={animateFadeYVariants({ delay: 0.45 })}
          initial="hidden"
          animate={showLoader ? "hidden" : "visible"}
        >
          We partner with startups, enterprises, and institutions to design,
          build, and scale — web products, mobile platforms, SaaS tools, AI
          solutions, enterprise software, and blockchain systems. One partner.
          Every layer of digital.
        </motion.p>

        {/* 4. CTA Buttons */}
        <motion.div
          variants={animateFadeYVariants({ delay: 0.6 })}
          initial="hidden"
          animate={showLoader ? "hidden" : "visible"}
          className="cta-row"
        >
          <motion.div
            className="btn-wrapper"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 350, damping: 14 }}
          >
            <Button
              href={process.env.NEXT_PUBLIC_START_YOUR_PROJECT}
              label="Start your Project"
              size="lg"
            />
          </motion.div>

          <motion.div
            className="btn-wrapper"
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 350, damping: 14 }}
          >
            <Button
              variant="grey"
              label="Explore Services"
              href={"#services"}
              icon={<RightArrowIcon />}
              iconPosition="end"
              size="lg"
            />
          </motion.div>
        </motion.div>

        {/* 5. Feature icons */}
        <motion.div
          variants={animateFadeYVariants({ delay: 0.75 })}
          initial="hidden"
          animate={showLoader ? "hidden" : "visible"}
          className="feature-row"
        >
          {[
            { icon: <ThunderIcon className="h-5 w-5" />, label: "End-to-End Delivery" },
            { icon: <WalletIcon className="h-5 w-5" />, label: "Transparent Engagement" },
            { icon: <SecureIcon className="h-5 w-5 -mt-px" />, label: "Web2 · Web3 · Enterprise" },
          ].map((item, i) => (
            <React.Fragment key={i}>
              {i !== 0 && <div className="divider" />}
              <motion.div
                className="chip"
                whileHover={{ x: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 20 }}
              >
                <motion.span
                  className="chip-icon"
                  whileHover={{
                    rotate: [0, -15, 15, -10, 10, 0],
                    scale: 1.25,
                  }}
                  transition={{ duration: 0.4 }}
                >
                  {item.icon}
                </motion.span>
                <span>{item.label}</span>
              </motion.div>
            </React.Fragment>
          ))}
        </motion.div>

        {/* 6. Stats */}
        <motion.div
          variants={animateFadeYVariants({ delay: 0.95 })}
          initial="hidden"
          animate={showLoader ? "hidden" : "visible"}
          className="stats-row"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              className="stat-card"
              whileHover={{ y: -6, scale: 1.04 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </motion.div>
          ))}
        </motion.div>

      </div>

      <HeroSpline setShowLoader={setShowLoader} showLoader={showLoader} />

      <div className="dx-bottom-layer">
        <Image
          src={"/images/hero-section-layer.png"}
          fill
          alt="layer"
          priority
          quality={80}
        />
      </div>
    </section>
  );
}

const HeroSpline = ({ setShowLoader, showLoader }) => {
  const spline = useRef();

  const onLoad = (splineApp) => {
    spline.current = splineApp;
  };

  useEffect(() => {
    document.body.style.overflow = showLoader ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showLoader]);

  const memoizedSpline = useMemo(
    () => (
      <Spline
        scene="https://prod.spline.design/dxkUAzkSOGMlL5JB/scene.splinecode"
        onLoad={onLoad}
        preserveDrawingBuffer={false}
      />
    ),
    []
  );

  return (
    <div className="dx-spline">
      <AnimatePresence mode="wait">
        {showLoader && (
          <motion.div
            className="fixed inset-0 z-50"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Animator onFinish={() => setShowLoader(false)} />
          </motion.div>
        )}
      </AnimatePresence>
      {memoizedSpline}
    </div>
  );
};