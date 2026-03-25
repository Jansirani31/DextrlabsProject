"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const BLOB_SRC = "/img/svg/anime_bg.svg";
const ANIM_DURATION = 5;

const draw = {
  hidden: { pathLength: 0, opacity: 0, scale: 0.4 },
  visible: {
    pathLength: 1,
    opacity: 1,
    scale: 1,
    transition: { duration: ANIM_DURATION, ease: "easeInOut" },
  },
};

export default function Animator({ onFinish }) {
  const [showBlob, setShowBlob] = useState(false);

  const handleDrawComplete = () => {
    // D logo done → show blob
    setShowBlob(true);
  };

  return (
    <div className="w-full h-[100vh] bg-black relative overflow-hidden" id="animate">

      {/* Blob — fades in after D logo, then fades out and calls onFinish */}
      <motion.img
        src={BLOB_SRC}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={showBlob ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 1, ease: "easeIn" }}
        onAnimationComplete={() => {
          if (showBlob) {
            // blob fully visible → now fade out
            setTimeout(onFinish, 500);
          }
        }}
        className="w-full object-cover absolute inset-0 z-0 h-[100vh]"
      />

      {/* D Logo SVG draw */}
      <div className="items-center flex justify-center absolute inset-0 z-10 animate-hue flex-col">
        <motion.svg
          width="260"
          height="260"
          fill="transparent"
          viewBox="0 0 100 150"
          initial="hidden"
          animate="visible"
          aria-hidden="true"
        >
          <motion.path
            variants={draw}
            d="M0.960693 76.3856V76.8856H1.46069H87.5156C90.5151 76.8856 93.5352 76.5399 96.3362 75.6062C99.1146 74.68 101.67 73.4037 103.883 71.773L103.883 71.7732L103.894 71.7652C105.986 70.1379 107.746 68.2647 109.04 65.9125C110.334 63.5599 111.04 60.9696 111.04 58.0349V19.9655C111.04 17.1429 110.333 14.5527 109.04 12.2019C107.751 9.85778 105.995 7.86913 103.894 6.23519L103.894 6.23505L103.883 6.22734C101.662 4.59016 99.1014 3.42988 96.3362 2.50816C93.5464 1.57822 90.5292 1.11475 87.5156 1.11475H1.46069H0.960693V1.61475V76.3856ZM28.746 23.8849H79.1396C80.0903 24.1009 80.9267 24.4186 81.7616 24.9375C82.568 25.545 82.9477 26.0217 83.1403 26.4499V51.424C83.1403 51.6222 83.0581 51.8609 82.8414 52.1498C82.6243 52.4393 82.2946 52.7486 81.8586 53.0757C81.0374 53.6915 80.1099 54.0067 79.1669 54.1155H28.746V23.8849Z"
            stroke="white"
            onAnimationComplete={handleDrawComplete}
          />
        </motion.svg>
      </div>
    </div>
  );
}
