"use client";

import React from "react";
import Image from "next/image";
import { Alert, Avatar, AvatarGroup } from "@heroui/react";
import Button from "../core/Button/Button";
import { ProvenDeliveryIcon, RightArrowIcon, ShopIcon } from "@/utils/icon";
import { Chip } from "../ui/Chip/Chip";
import GroupAvatar from "./GroupAvatar";
import { animateFadeYVariants } from "@/utils/animate";
import { motion } from "framer-motion";

const users = [
  "/profile-image/profile-1.webp",
  "/profile-image/profile-2.webp",
  "/profile-image/profile-3.webp",
  "/profile-image/profile-4.webp",
  "/profile-image/profile-1.webp",
];

function Stars() {
  return (
    <div className="flex gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Image src="/img/svg/star.svg" width={18} height={18} alt={i} key={i} loading="lazy" />
      ))}
    </div>
  );
}

function TestimonialCard({ item }) {
  return (
    <div className="dx-testimonial-card">
      <Stars />
      <p className="quote">“{item.quote}”</p>
      <div className="dx-testimonial-profile">
        <Image
          src="/img/image.jpg"
          width={46}
          height={46}
          alt={item.name}
          className="rounded-full h-12 w-12 object-cover"
        />
        <div>
          <h6 className="name">{item.name}</h6>
          <p className="title">{item.title}</p>
        </div>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="identity" className="dx-features">
      <div className="dx-features-container">
        <div className="dx-features-content">
          <Chip text="Identify" />
          <motion.h2
            variants={animateFadeYVariants()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            Built for Every Stage,{" "}
            <span className="line-br">
              Every <span className="dt-secondary-text"> Business</span>
            </span>
          </motion.h2>
          <motion.p
            variants={animateFadeYVariants()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="dt-para"
          >
            We work with founders, product leaders, enterprises, and institutions — at every stage and across every domain of digital. Whoever you are, we&apos;ve built for businesses like yours.
          </motion.p>
          <motion.div
            variants={animateFadeYVariants()}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="dx-features-content-footer"
          >
            <Button
              label="Start your Project"
              href={process.env.NEXT_PUBLIC_START_YOUR_PROJECT}
              icon={<RightArrowIcon />}
              iconPosition="end"
              size="lg"
            />
            {/* <GroupAvatar avatars={users} limit={3} /> */}
          </motion.div>
        </div>
        {/* Stats */}
        <motion.div
          className="dt-investor-card-container"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {statCards.map((card, i) => (
            <Cards {...card} key={card.id} />
          ))}
        </motion.div>

        {/* <div className="dx-features-testimonial">
          <div className="marquee-vertical" style={{ height: 620 }}>
            <div
              className="marquee-track"
              style={{
                animationName: "marquee-scroll",
              }}
            >
              {column1.map((t, i) => (
                <TestimonialCard key={`c1-${i}`} item={t} />
              ))}
            </div>
          </div>

          <div className="marquee-vertical hide-mobile" style={{ height: 620 }}>
            <div
              className="marquee-track"
              style={{
                animationName: "marquee-scroll-reverse",
              }}
            >
              {column2.map((t, i) => (
                <TestimonialCard key={`c2-${i}`} item={t} />
              ))}
            </div>
          </div>
        </div> */}
      </div>
    </section>
  );
}

const statCards = [
  {
    id: 1,
    title: "Startups & Founders",
    value:
      "You have a vision. We help you validate, design, and build — whether it's a SaaS product, a consumer app, a marketplace, or a Web3 protocol. From zero to launch, and beyond.",
    valueColor: "lavender",
    icon: <ProvenDeliveryIcon />,
  },
  {
    id: 2,
    title: "Growing Businesses",
    value:
      "You're past early stage and need to scale your digital infrastructure — new platforms, automation, AI integration, or expanding your product line. We build for where you're going, not just where you are.",
    valueColor: "lavender",
    icon: <ShopIcon className="-mr-px" />,
  },
  {
    id: 3,
    title: "Enterprises & Institutions",
    value:
      "Large-scale digital transformation, compliance-ready infrastructure, internal portals, and stakeholder systems. We handle complexity at enterprise scale with security and governance built in.",
    valueColor: "lavender",
    icon: <ProvenDeliveryIcon />,
  },
  {
    id: 4,
    title: "Agencies & Studio Partners",
    value:
      "Need a reliable white-label tech team? We handle the development and infrastructure so you can focus on strategy and creative. Clean delivery, no drama, every time.",
    valueColor: "lavender",
    icon: <ShopIcon className="-mr-px" />,
  },
];

const Cards = (card) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 40 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
      }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="dt-investor-card group cursor-default"
    >
      <div className="dt-investor-card-wrapper">
        <div
          className={`gradient-box ${card.valueColor} group-hover:-translate-y-10`}
        />
        <div className="dt-investor-icon-box">{card.icon}</div>
        <div className="dt-investor-content">
          <h3>{card.title}</h3>
          <p>{card.value}</p>
        </div>
      </div>
    </motion.div>
  );
};
